import { format, eachDayOfInterval, startOfDay, subDays, isSameDay } from "date-fns";

interface CheckIn {
  id: string;
  challengeId: string;
  date: string | Date;
  checked: boolean;
}

interface ChallengeProgressProps {
  startDate: Date;
  endDate: Date;
  checkIns: CheckIn[];
}

export function ChallengeProgress({
  startDate,
  endDate,
  checkIns,
}: ChallengeProgressProps) {
  const totalDays = eachDayOfInterval({
    start: startOfDay(startDate),
    end: startOfDay(endDate),
  }).length;

  const checkedDays = checkIns.filter((ci) => ci.checked).length;
  const progress = totalDays > 0 ? (checkedDays / totalDays) * 100 : 0;

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const yesterday = subDays(now, 1);
  yesterday.setHours(0, 0, 0, 0);

  let streak = 0;
  for (let i = 0; i < totalDays; i++) {
    const d = subDays(now, i);
    const ci = checkIns.find((c) => isSameDay(startOfDay(c.date), d));
    if (ci?.checked) streak++;
    else break;
  }

  const missedYesterday = !checkIns.some(
    (c) => isSameDay(startOfDay(c.date), yesterday) && c.checked
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-900">
          Progression
        </span>
        <span className="text-sm font-semibold text-zinc-900">
          {checkedDays}/{totalDays}
        </span>
      </div>
      <div className="w-full bg-zinc-200 rounded-full h-2">
        <div
          className="bg-green-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="flex items-center gap-4 text-xs text-zinc-500 mt-2">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          Série : {streak} jour{streak > 1 ? "s" : ""} d'affilée
        </span>
        {missedYesterday && (
          <span className="flex items-center gap-1 text-amber-600">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Jour manqué hier — reprends doucement demain
          </span>
        )}
      </div>
    </div>
  );
}
