"use client";

import { usePointsSummaryContext } from "@/features/rewards/context/PointsSummaryContext";

export function PointsDisplay() {
  const { status, data } = usePointsSummaryContext();

  if (status !== "success" || !data) return null;

  return (
    <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-brand-gold/20 bg-brand-gold/10 px-3 py-1.5">
      <span className="text-sm">⚡</span>
      <span className="text-xs font-semibold text-brand-gold">
        {data.totalPoints.toLocaleString()} pts
      </span>
      <span className="text-xs text-brand-gold/50">· Lv {data.level}</span>
    </div>
  );
}
