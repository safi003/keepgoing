"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { CreateLimitTip } from "@/components/layout/CreateLimitTip";
import { useI18n } from "@/lib/i18n";

export default function NewChallengePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [createAnyway, setCreateAnyway] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      router.push("/signin");
      return;
    }
    fetch("http://localhost:3000/api/challenges").then(async (res) => {
      const data = await res.json();
      if (res.status === 403 && data?.error === "LIMIT_REACHED") {
        setShowTip(true);
      }
    });
  }, [session?.user?.id, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, startDate, endDate }),
      });

      if (res.status === 403) {
        const data = await res.json();
        if (data.error === "LIMIT_REACHED") {
          setShowTip(true);
          setLoading(false);
          return;
        }
      }

      if (!res.ok) throw new Error("Erreur lors de la création");

      const challenge = await res.json();
      router.push(`/challenges/${challenge.id}`);
    } catch (e) {
      setError(t.newChallenge.createError);
      setLoading(false);
    }
  }

  if (!session?.user?.id) return null;

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8">
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            <span>←</span>
            <span className="text-sm font-medium">{t.challenge.back}</span>
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold text-zinc-900 mb-1">
          {t.newChallenge.title}
        </h1>
        <p className="text-zinc-500 text-sm mb-6">
          {t.newChallenge.subtitle}
        </p>

        {showTip && !createAnyway && (
          <div className="mb-6">
            <CreateLimitTip
              onCreateAnyway={() => setCreateAnyway(true)}
              onCancel={() => setShowTip(false)}
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              {t.newChallenge.nameLabel}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.newChallenge.namePlaceholder}
              className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none"
              disabled={loading || (showTip && !createAnyway)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                {t.newChallenge.startLabel}
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none"
                disabled={loading || (showTip && !createAnyway)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                {t.newChallenge.endLabel}
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 outline-none"
                disabled={loading || (showTip && !createAnyway)}
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <Button type="submit" className="w-full" isLoading={loading} disabled={loading || (showTip && !createAnyway)}>
            {t.newChallenge.submit}
          </Button>
        </form>
      </div>
    </div>
  );
}
