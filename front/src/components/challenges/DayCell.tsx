import { format, isPast } from "date-fns";
import { Check } from "lucide-react";

interface DayCellProps {
  date: Date;
  checkIn?: { checked: boolean } | null;
  onToggle: (date: Date) => Promise<void>;
  isFuture: boolean;
}

export function DayCell({
  date,
  checkIn,
  onToggle,
  isFuture,
}: DayCellProps) {
  const checked = checkIn?.checked || false;
  const isPastDay = isPast(date);

  const handleClick = async () => {
    if (isFuture) return;
    await onToggle(date);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isFuture}
      className={`aspect-square rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center gap-1 ${
        checked
          ? "border-green-500 bg-green-100 text-green-600 shadow-[0_0_0_2px_rgba(34,197,94,0.2)]"
          : isPastDay
          ? "border-zinc-200 bg-zinc-50 text-zinc-400 hover:border-zinc-300 hover:bg-zinc-100"
          : "border-zinc-100 bg-white text-zinc-200"
      }`}
    >
      <span className="text-[10px] font-medium leading-none">
        {format(date, "d")}
      </span>
      {checked && (
        <span className="text-[8px]">
          <Check className="h-3 w-3" />
        </span>
      )}
    </button>
  );
}

export default DayCell;
