import { startOfDay, eachDayOfInterval, isSameDay } from "date-fns";
import { DayCell } from "@/components/challenges/DayCell";

interface CheckIn {
  id: string;
  challengeId: string;
  date: string | Date;
  checked: boolean;
}

interface ChallengeWallProps {
  checkIns: CheckIn[];
  onToggle: (date: Date) => Promise<void>;
  startDate: Date;
  endDate: Date;
}

export function ChallengeWall({
  checkIns,
  onToggle,
  startDate,
  endDate,
}: ChallengeWallProps) {
  const days = eachDayOfInterval({
    start: startOfDay(startDate),
    end: startOfDay(endDate),
  });

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-1">
        {days.map((date) => {
          const checkIn = checkIns.find((ci) =>
            isSameDay(startOfDay(ci.date), date)
          );
          const isFuture = date > now;
          return (
            <DayCell
              key={format(date, "yyyy-MM-dd")}
              date={date}
              checkIn={checkIn}
              onToggle={onToggle}
              isFuture={isFuture}
            />
          );
        })}
      </div>
      <div className="text-[11px] text-zinc-500 mt-2">
        Les jours grisés sont dans le futur et ne sont pas cochables.
      </div>
    </div>
  );
}

import { format } from "date-fns";
