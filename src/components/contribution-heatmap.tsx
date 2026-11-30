import type { GithubContributionDay } from "@/lib/github";
import { cn } from "@/lib/cn";

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-border",
  1: "bg-accent/25",
  2: "bg-accent/50",
  3: "bg-accent/75",
  4: "bg-accent",
};

export function ContributionHeatmap({ days }: { days: GithubContributionDay[] }) {
  const weeks: GithubContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="flex gap-[3px] overflow-x-auto pb-1" aria-label="GitHub contribution calendar">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((day) => (
            <div
              key={day.date}
              title={`${day.count} contributions on ${day.date}`}
              className={cn("size-[10px] rounded-[2px]", LEVEL_CLASSES[day.level])}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
