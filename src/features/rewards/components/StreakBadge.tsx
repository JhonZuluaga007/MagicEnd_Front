interface StreakBadgeProps {
  streak: number;
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 px-3 py-1 ${streak > 0 ? "animate-pulse-slow" : ""}`}>
      <span className="text-base">🔥</span>
      <span className="text-sm font-semibold text-brand-gold">{streak}</span>
      <span className="text-xs text-brand-gold/70">day streak</span>
    </div>
  );
}
