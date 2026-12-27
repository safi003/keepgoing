"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Menu } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useSidebar } from "@/components/ui/sidebar";
import { useI18n } from "@/lib/i18n";

export function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();
  const { t } = useI18n();
  const showSidebarToggle = pathname?.startsWith("/dashboard");

  const menuButton = showSidebarToggle ? (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      aria-label="Menu"
      className="md:hidden inline-flex items-center justify-center rounded-md p-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
    >
      <Menu className="h-5 w-5" />
    </button>
  ) : null;

  if (status === "loading") {
    return (
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-zinc-900">
            {menuButton}
            {t.nav.brand}
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          {menuButton}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-semibold text-zinc-900 hidden md:block"
          >
            {t.nav.brand}
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <Link
            href="/challenges/new"
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            {t.nav.newChallenge}
          </Link>

          {session?.user?.image ? (
            <img
              src={session.user.image}
              alt={t.nav.profileAlt}
              className="h-8 w-8 rounded-full object-cover border border-zinc-300"
            />
          ) : (
            <span className="text-sm font-medium text-zinc-600">
              {session?.user?.name?.split(" ")[0] || t.nav.you}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
