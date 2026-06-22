import type { PointsSummaryResponse } from "@/features/rewards/types/rewards.types";

interface LevelProgressBarProps {
  data: PointsSummaryResponse;
}

const LEVEL_THRESHOLDS = [0, 500, 1500, 3500, 7500, 15000];

function computeProgress(data: PointsSummaryResponse): {
  pct: number;
  currentFloor: number;
  nextLevelAt: number | null;
  pointsToNext: number | null;
} {
  const currentFloor = LEVEL_THRESHOLDS[data.level - 1] ?? 0;
  const nextLevelAt = data.nextLevelAt;

  if (nextLevelAt === null) {
    return { pct: 100, currentFloor, nextLevelAt: null, pointsToNext: null };
  }

  const range = nextLevelAt - currentFloor;
  const earned = data.totalPoints - currentFloor;
  const pct = Math.min(100, Math.round((earned / range) * 100));
  const pointsToNext = nextLevelAt - data.totalPoints;

  return { pct, currentFloor, nextLevelAt, pointsToNext };
}

export function LevelProgressBar({ data }: LevelProgressBarProps) {
  const { pct, nextLevelAt, pointsToNext } = computeProgress(data);
  const isMaxLevel = nextLevelAt === null;

  return (
    <div className="rounded-xl border border-brand-dark-border bg-brand-dark-card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-300">Level {data.level}</span>
          {isMaxLevel && (
            <span className="rounded-full bg-brand-gold/15 border border-brand-gold/20 px-2 py-0.5 text-brand-gold font-medium">
              Max
            </span>
          )}
        </div>
        {!isMaxLevel && (
          <span className="text-slate-500">
            <span className="text-slate-300 font-medium">{pointsToNext?.toLocaleString()}</span> pts to Level {data.level + 1}
          </span>
        )}
      </div>

      <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-gold transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{data.totalPoints.toLocaleString()} pts</span>
        {!isMaxLevel && <span>{nextLevelAt?.toLocaleString()} pts</span>}
      </div>
    </div>
  );
}
