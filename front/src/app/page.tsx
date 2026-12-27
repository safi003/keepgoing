"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { t } = useI18n();

  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-zinc-900">{t.nav.brand}</h1>
            <p className="text-zinc-500 text-sm mt-1">
              {t.home.tagline}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-zinc-900 mb-6">
              {t.home.signInTitle}
            </h2>
            <button
              onClick={() => router.push("/signin")}
              className="w-full flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-700 shadow-sm hover:bg-zinc-50 transition-colors"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53"
                />
              </svg>
              {t.home.continueWithGoogle}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12">
      <div className="mx-auto max-w-md text-center">
        <div className="h-16 w-16 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 font-bold text-2xl mb-6 mx-auto">
          K
        </div>
        <h1 className="text-3xl font-bold text-zinc-900 mb-3">
          {t.home.greeting(session?.user?.name?.split(" ")[0] || "")}
        </h1>
        <p className="text-zinc-500 text-lg mb-10">
          {t.home.ready}
        </p>
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full rounded-xl bg-zinc-900 px-6 py-4 text-sm font-medium text-white hover:bg-zinc-800 transition-colors shadow-lg"
        >
          {t.home.viewChallenges}
        </button>
      </div>
    </div>
  );
}
