"use client";

import {
  ENCOURAGEMENTS,
  ENCOURAGEMENTS_EN,
  QUOTES,
  QUOTES_EN,
} from "@/data/quotes";
import { useI18n } from "@/lib/i18n";

interface DailyEncouragementProps {
  firstName: string;
}

export function DailyEncouragement({ firstName }: DailyEncouragementProps) {
  const { lang, t } = useI18n();
  const quotes = lang === "en" ? QUOTES_EN : QUOTES;
  const encouragements =
    lang === "en" ? ENCOURAGEMENTS_EN(firstName) : ENCOURAGEMENTS(firstName);
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="rounded-xl border border-amber-100 bg-amber-50 p-5">
      <p className="text-sm font-medium text-amber-800">
        {encouragements[Math.floor(Math.random() * encouragements.length)]}
      </p>
      <div className="mt-4 flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-wider text-amber-500">
          {t.encouragement.quoteLabel}
        </span>
        <p className="text-sm italic text-amber-700">
          "{quote.text}"
        </p>
        <p className="text-xs font-medium text-amber-600 mt-1">
          — {quote.source}
        </p>
      </div>
    </div>
  );
}
