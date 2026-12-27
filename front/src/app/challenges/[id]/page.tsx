"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { format, startOfDay, isSameDay } from "date-fns";
import { ChallengeProgress } from "@/components/challenges/ChallengeProgress";
import { PremiumChallengeCalendar } from "@/components/challenges/PremiumChallengeCalendar";
import { DailyEncouragement } from "@/components/encouragements/DailyEncouragement";
import { useI18n } from "@/lib/i18n";

export const dynamic = "force-dynamic";

interface CheckIn {
  id: string;
  challengeId: string;
  date: string | Date;
  checked: boolean;
}

type Challenge = {
  id: string;
  name: string;
  startDate: string | Date;
  endDate: string | Date;
  userId: string;
  checkIns: CheckIn[];
};

export default function ChallengePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: session } = useSession();
  const router = useRouter();
  const { t } = useI18n();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.user?.id) {
      router.push("/signin");
      return;
    }
    fetchChallenge();
  }, [session?.user?.id, id, router]);

  async function fetchChallenge() {
    try {
      const res = await fetch(`/api/challenges/${id}`);
      if (res.status === 404) {
        setError(t.challenge.notFound);
        setLoading(false);
        return;
      }
      const data = await res.json();
      setChallenge(data);
    } catch (e) {
      setError(t.challenge.loadError);
    } finally {
      setLoading(false);
    }
  }

  async function toggleDay(date: Date) {
    const targetDate = startOfDay(date);
    const existing = challenge?.checkIns.find((ci) =>
      isSameDay(startOfDay(ci.date), targetDate)
    );

    if (existing) {
      await fetch(`/api/checkins/${existing.id}`, {
        method: "DELETE",
      });
    } else {
      await fetch("/api/checkins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: id, date: format(targetDate, "yyyy-MM-dd") }),
      });
    }

    await fetchChallenge();
  }

  if (loading || !challenge || !session?.user?.id) return null;

  const firstName = session.user.name?.split(" ")[0] || "";

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-6">
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur mb-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            <span>←</span>
            <span className="text-sm font-medium">{t.challenge.back}</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm font-medium text-zinc-600">
              {firstName}
            </span>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold text-zinc-900 mb-1">{challenge.name}</h1>
        <p className="text-zinc-500 text-sm mb-6">
          {t.challenge.dateRange(
            format(new Date(challenge.startDate), "dd/MM/yyyy"),
            format(new Date(challenge.endDate), "dd/MM/yyyy")
          )}
        </p>

        <DailyEncouragement firstName={firstName} />

        <div className="mt-6">
          <ChallengeProgress
            startDate={new Date(challenge.startDate)}
            endDate={new Date(challenge.endDate)}
            checkIns={challenge.checkIns}
          />
        </div>

        <div className="mt-8">
          <PremiumChallengeCalendar
            checkIns={challenge.checkIns}
            onToggle={toggleDay}
            startDate={new Date(challenge.startDate)}
            endDate={new Date(challenge.endDate)}
          />
        </div>
      </div>
    </div>
  );
}
