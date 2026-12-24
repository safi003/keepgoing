"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";

interface Challenge {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  _count?: { checkIns: number };
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.id) {
      router.push("/signin");
      return;
    }
    fetchChallenges();
  }, [session?.user?.id, router]);

  async function fetchChallenges() {
    try {
      const res = await fetch("/api/challenges");
      const data = await res.json();
      setChallenges(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (loading || !session?.user?.id) return null;

  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-zinc-900">
            Keepgoing
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/challenges/new")}
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              Nouveau challenge
            </button>
            <span className="text-sm font-medium text-zinc-600">
              {session.user?.name?.split(" ")[0] || "Vous"}
            </span>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-2xl font-bold text-zinc-900 mb-6">
          Mes challenges
        </h1>

        {challenges.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-zinc-500 text-lg mb-6">
              Aucun challenge pour le moment.
            </p>
            <button
              onClick={() => router.push("/challenges/new")}
              className="rounded-md bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              Créer mon premier challenge
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {challenges.map((challenge) => {
              const totalDays = Math.ceil(
                (new Date(challenge.endDate).getTime() -
                  new Date(challenge.startDate).getTime()) /
                  (1000 * 60 * 60 * 24)
              );
              const checkedCount = challenge._count?.checkIns || 0;
              return (
                <div
                  key={challenge.id}
                  className="bg-white rounded-xl border border-zinc-200 p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                    {challenge.name}
                  </h3>
                  <p className="text-sm text-zinc-500 mb-3">
                    Du{" "}
                    {new Date(challenge.startDate).toLocaleDateString("fr-FR")}{" "}
                    au{" "}
                    {new Date(challenge.endDate).toLocaleDateString("fr-FR")}
                  </p>
                  <div className="w-full bg-zinc-200 rounded-full h-2 mb-3">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${(checkedCount / Math.max(totalDays, 1)) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs font-semibold text-zinc-600">
                    {checkedCount}/{totalDays} jours
                  </p>
                  <button
                    onClick={() => router.push(`/challenges/${challenge.id}`)}
                    className="mt-4 w-full rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200 transition-colors"
                  >
                    Voir le mur
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
