"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { SidebarBody, SidebarLink } from "@/components/ui/sidebar";
import { LayoutDashboard, Plus, LogOut } from "lucide-react";
import ChallengeCard from "@/components/challenges/ChallengeCard";
import { useI18n } from "@/lib/i18n";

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
  const { t } = useI18n();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    if (!session?.user?.id) {
      router.push("/signin");
      return;
    }
    fetchChallenges();
  }, [session?.user?.id, router]);

  if (loading || !session?.user?.id) return null;

  const links = [
    {
      label: t.nav.dashboard,
      href: "/dashboard",
      icon: (
        <LayoutDashboard className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: t.nav.newChallenge,
      href: "/challenges/new",
      icon: (
        <Plus className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: t.nav.logout,
      href: "/signout",
      icon: (
        <LogOut className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
  ];

  const firstName = session.user?.name?.split(" ")[0] || t.nav.you;
  const email = session.user?.email || "";
  const initial = session.user?.name?.charAt(0) || "U";

  return (
    <div className="min-h-screen bg-zinc-50 md:flex">
      <SidebarBody className="h-full">
          <div className="flex flex-col flex-1 overflow-y-auto px-4 py-4">
            <div className="flex items-center gap-2 px-2 py-4 mb-6">
              <div className="h-8 w-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white font-bold text-sm">
                K
              </div>
              <span className="font-bold text-zinc-900 dark:text-white text-sm hidden md:inline">
                {t.nav.brand}
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-1">
              {links.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
            </div>
          </div>
          <div className="px-4 py-4 border-t border-neutral-200 dark:border-neutral-700 overflow-hidden">
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-neutral-700">
              <div className="h-8 w-8 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {initial}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                  {firstName}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                  {email}
                </div>
              </div>
            </div>
          </div>
      </SidebarBody>

      <main className="min-h-0 flex-1 overflow-y-auto px-4 py-8 md:px-8 transition-all duration-300">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
            {t.dashboard.title}
          </h1>

          {challenges.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-6">
                {t.dashboard.empty}
              </p>
              <button
                onClick={() => router.push("/challenges/new")}
                className="rounded-md bg-zinc-900 dark:bg-zinc-800 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
              >
                {t.dashboard.createFirst}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {challenges.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  id={challenge.id}
                  name={challenge.name}
                  startDate={challenge.startDate}
                  endDate={challenge.endDate}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
