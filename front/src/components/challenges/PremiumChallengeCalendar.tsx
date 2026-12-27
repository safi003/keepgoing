"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  eachDayOfInterval,
  format,
  isSameDay,
  startOfDay,
} from "date-fns";
import { enUS, fr } from "date-fns/locale";
import { Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface CheckIn {
  id: string;
  challengeId: string;
  date: string | Date;
  checked: boolean;
}

interface PremiumChallengeCalendarProps {
  checkIns: CheckIn[];
  onToggle: (date: Date) => Promise<void>;
  startDate: Date;
  endDate: Date;
}

export function PremiumChallengeCalendar({
  checkIns,
  onToggle,
  startDate,
  endDate,
}: PremiumChallengeCalendarProps) {
  const { lang, t } = useI18n();
  const dateLocale = lang === "en" ? enUS : fr;
  const days = eachDayOfInterval({
    start: startOfDay(startDate),
    end: startOfDay(endDate),
  });

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  // Monday-first grid: shift the first day to its weekday column.
  const leadingBlanks = (days[0].getDay() + 6) % 7;

  const [expandedDay, setExpandedDay] = useState<Date | null>(null);
  const [flipRect, setFlipRect] = useState<DOMRect | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const isChecked = (date: Date) =>
    checkIns.some((ci) => isSameDay(startOfDay(ci.date), date) && ci.checked);

  const isFutureDay = (date: Date) => date > now;
  const isToday = (date: Date) => isSameDay(date, now);

  // FLIP animation when expandedDay changes
  useEffect(() => {
    if (!expandedDay || !flipRect || !cardRef.current || !overlayRef.current) {
      return;
    }

    const card = cardRef.current;
    const overlay = overlayRef.current;
    const rect = flipRect;

    card.style.transition = "none";
    card.style.top = `${rect.top}px`;
    card.style.left = `${rect.left}px`;
    card.style.width = `${rect.width}px`;
    card.style.height = `${rect.height}px`;
    card.style.borderRadius = "12px";

    card.classList.remove("active");
    card.style.opacity = "1";
    overlay.classList.add("active");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.style.transition =
          "all 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.4s";
        const finalW = 320;
        const finalH = 360;
        const finalTop = Math.max(20, (window.innerHeight - finalH) / 2);
        const finalLeft = Math.max(20, (window.innerWidth - finalW) / 2);
        card.style.top = `${finalTop}px`;
        card.style.left = `${finalLeft}px`;
        card.style.width = `${finalW}px`;
        card.style.height = `${finalH}px`;
        card.style.borderRadius = "20px";
        card.classList.add("active");
      });
    });
  }, [expandedDay, flipRect]);

  const handleToggle = async (date: Date) => {
    await onToggle(date);
    // Keep the card open so the user can see the result
  };

  const closeCard = useCallback(() => {
    const card = cardRef.current;
    const overlay = overlayRef.current;
    if (!card || !overlay) return;

    overlay.classList.remove("active");
    card.classList.remove("active");

    if (flipRect) {
      card.style.transition =
        "all 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.4s";
      card.style.top = `${flipRect.top}px`;
      card.style.left = `${flipRect.left}px`;
      card.style.width = `${flipRect.width}px`;
      card.style.height = `${flipRect.height}px`;
      card.style.borderRadius = "12px";
    }

    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setExpandedDay(null);
      setFlipRect(null);
      if (cardRef.current) cardRef.current.style.opacity = "0";
    }, 400);
  }, [flipRect]);

  const handleCellClick = (date: Date, cellEl: HTMLElement) => {
    if (isFutureDay(date)) return;
    setFlipRect(cellEl.getBoundingClientRect());
    setExpandedDay(date);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          {t.wall.title}
        </h2>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-3 text-center">
        {t.wall.weekdays.map((d, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-200 p-2 text-[10px] uppercase font-bold text-zinc-500 dark:text-zinc-400"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {Array.from({ length: leadingBlanks }).map((_, i) => (
          <div key={`blank-${i}`} aria-hidden="true" />
        ))}
        {days.map((date) => {
          const checked = isChecked(date);
          const disabled = isFutureDay(date);
          const today = isToday(date);

          return (
            <button
              key={format(date, "yyyy-MM-dd")}
              data-cell={format(date, "yyyy-MM-dd")}
              onClick={(e) => handleCellClick(date, e.currentTarget as HTMLElement)}
              disabled={disabled}
              data-checked={checked ? "true" : "false"}
              aria-pressed={checked}
              className={`aspect-square rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-1 ${
                checked
                  ? "border-green-500 bg-green-100 text-green-700 shadow-[0_0_0_2px_rgba(34,197,94,0.2)]"
                  : disabled
                  ? "border-zinc-200 bg-zinc-100 text-zinc-400 cursor-not-allowed"
                  : today && !checked
                  ? "border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500"
                  : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50 hover:scale-105 z-10"
              }`}
            >
              {checked ? (
                <>
                  <span className="text-[8px] text-green-600 flex items-center justify-center">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-xs font-medium leading-none text-green-700">
                    {format(date, "d")}
                  </span>
                </>
              ) : (
                <span className="text-xs font-medium leading-none">
                  {format(date, "d")}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
        <span className="w-2 h-2 rounded-full bg-green-500" />
        <span>{t.wall.done}</span>
      </div>

      <div
        ref={overlayRef}
        className={`fixed inset-0 z-50 ${expandedDay ? "pointer-events-auto" : "pointer-events-none"}`}
        onClick={closeCard}
      />
      <div
        ref={cardRef}
        className={`fixed z-[60] transition-all duration-500 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-2xl`}
        style={{
          opacity: expandedDay ? 1 : 0,
          pointerEvents: expandedDay ? "auto" : "none",
          display: "block",
        }}
      >
        {expandedDay && (
          <div className="w-[320px] h-[360px] rounded-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isChecked(expandedDay)
                    ? "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                }`}>
                  {isChecked(expandedDay) ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span className="text-xs font-bold">
                      {format(expandedDay, "d")}
                    </span>
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-white first-letter:uppercase">
                    {format(expandedDay, "EEEE dd MMMM", {
                      locale: dateLocale,
                    })}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {isChecked(expandedDay)
                      ? t.wall.completed
                      : t.wall.todo}
                  </div>
                </div>
              </div>
              <button
                onClick={closeCard}
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
              </button>
            </div>
            <div className="flex-1 p-6 flex flex-col items-center justify-center gap-3">
              <div className="text-4xl font-bold">
                {isChecked(expandedDay) ? "✓" : "○"}
              </div>
              <button
                onClick={() => handleToggle(expandedDay)}
                disabled={isFutureDay(expandedDay)}
                className={`w-full py-3 rounded-xl font-medium transition-all ${
                  isChecked(expandedDay)
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-green-600 text-white hover:bg-green-700"
                } ${isFutureDay(expandedDay)
                  ? "opacity-50 cursor-not-allowed"
                  : ""}`}
              >
                {isChecked(expandedDay)
                  ? t.wall.markNotDone
                  : t.wall.markDone}
              </button>
              {isFutureDay(expandedDay) && (
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {t.wall.futureHint}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PremiumChallengeCalendar;


