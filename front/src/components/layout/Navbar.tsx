import Link from "next/link";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-zinc-900">
            Keepgoing
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-semibold text-zinc-900"
        >
          Keepgoing
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/challenges/new"
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Nouveau challenge
          </Link>

          {session?.user?.image ? (
            <img
              src={session.user.image}
              alt="Profil"
              className="h-8 w-8 rounded-full object-cover border border-zinc-300"
            />
          ) : (
            <span className="text-sm font-medium text-zinc-600">
              {session?.user?.name?.split(" ")[0] || "Vous"}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
