import { StreakBadge } from "./StreakBadge";
import type { CheckinStatusResponse } from "@/features/rewards/types/rewards.types";

interface CheckinStatusPanelProps {
  data: CheckinStatusResponse;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "Never";
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateStr + "T00:00:00"));
}

export function CheckinStatusPanel({ data }: CheckinStatusPanelProps) {
  return (
    <div className="flex flex-col gap-6 animate-slide-up">
      {data.hasCheckedInToday && (
        <div className="flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3">
          <span className="text-xl">✅</span>
          <div>
            <p className="text-sm font-semibold text-amber-400">Already Claimed Today</p>
            <p className="text-xs text-amber-400/70">Come back tomorrow to keep your streak alive.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-dark-border bg-brand-dark-card p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">
            Today&apos;s Reward
          </p>
          <p className="text-3xl font-bold text-brand-gold">+{data.rewardAmount}</p>
          <p className="text-xs text-slate-400 mt-1">points</p>
        </div>

        <div className="rounded-xl border border-brand-dark-border bg-brand-dark-card p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">
            Current Streak
          </p>
          <StreakBadge streak={data.streak} />
        </div>

        <div className="rounded-xl border border-brand-dark-border bg-brand-dark-card p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-2">
            Last Check-in
          </p>
          <p className="text-sm text-slate-300 font-medium leading-snug">
            {formatDate(data.lastCheckinDate)}
          </p>
        </div>
      </div>
    </div>
  );
}
