"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { format, startOfDay, eachDayOfInterval, isSameDay } from "date-fns";
import GlassFolder, { FolderFile } from "@/components/ui/glass-folder-cards";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/components/theme/theme-provider";

interface CheckInDay extends FolderFile {
  checked: boolean;
  checkInId?: string;
}

interface ChallengeCardProps {
  id: string;
  name: string;
  startDate: string | Date;
  endDate: string | Date;
}

export default function ChallengeCard({ id, name, startDate, endDate }: ChallengeCardProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const { lang, t } = useI18n();
  const { theme } = useTheme();
  const [files, setFiles] = useState<CheckInDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.id) {
      router.push("/signin");
      return;
    }
    loadFiles();
  }, [session?.user?.id, id, router, lang]);

  async function loadFiles() {
    try {
      const res = await fetch(`/api/challenges/${id}`);
      const data = await res.json();
      const days = eachDayOfInterval({
        start: startOfDay(new Date(data.startDate)),
        end: startOfDay(new Date(data.endDate)),
      });
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      const fileList: CheckInDay[] = days.map((d, i) => {
        const ci = data.checkIns?.find((c: { date: string | Date; id: string }) =>
          isSameDay(startOfDay(new Date(c.date)), d)
        );
        const checked = !!ci?.checked;
        const isFuture = d > now;
        return {
          name: t.challenge.dayName(i + 1),
          meta: format(d, "dd/MM"),
          art: (checked ? "glacier" : isFuture ? "none" : "ember") as any,
          checked,
          checkInId: ci?.id,
        };
      });

      setFiles(fileList);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = eachDayOfInterval({ start: startOfDay(start), end: startOfDay(end) });

  async function toggleDay(file: CheckInDay, index: number) {
    if (!session?.user?.id) return;
    const day = days[index];
    if (!day || isNaN(day.getTime())) return;

    try {
      if (file.checked && file.checkInId) {
        await fetch(`/api/checkins/${file.checkInId}`, { method: "DELETE" });
      } else {
        const iso = startOfDay(day).toISOString();
        await fetch("/api/checkins", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ challengeId: id, date: iso }),
        });
      }
      loadFiles();
    } catch (e) {
      console.error(e);
    }
  }

  if (loading || !files.length) return null;

  const checkedCount = files.filter((f) => f.checked).length;

  return (
    <GlassFolder
      label={name}
      meta={t.challenge.progressMeta(checkedCount, files.length)}
      lang={lang}
      tone={theme}
      art="aurora"
      seed={hashString(name)}
      action="none"
      onPress={() => router.push(`/challenges/${id}`)}
      files={files}
      onFileSelect={(file) => {
        const idx = files.findIndex((f) => f === file);
        toggleDay(file as CheckInDay, idx);
      }}
      width={260}
    />
  );
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
