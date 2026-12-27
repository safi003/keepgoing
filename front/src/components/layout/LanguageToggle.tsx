"use client";

import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n-config";

const LANGS: Lang[] = ["fr", "en"];

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="flex items-center rounded-md border border-zinc-200 p-0.5"
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
            lang === code
              ? "bg-zinc-900 text-white"
              : "text-zinc-600 hover:text-zinc-900"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
