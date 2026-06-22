import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { RewardCardData } from "@/features/rewards/types/rewards.types";

interface RewardCardProps {
  card: RewardCardData;
  onClick: (card: RewardCardData) => void;
}

export function RewardCard({ card, onClick }: RewardCardProps) {
  const handleClick = () => {
    if (card.isAvailable) onClick(card);
  };

  return (
    <div className="relative">
      <Card
        onClick={card.isAvailable ? handleClick : undefined}
        className={`flex flex-col gap-4 p-6 h-full ${!card.isAvailable ? "opacity-60" : ""}`}
      >
        <div className="flex items-start justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary/10 text-3xl">
            {card.icon}
          </div>
          {!card.isAvailable && (
            <Badge variant="default">Coming Soon</Badge>
          )}
          {card.isAvailable && card.requiresAuth && (
            <Badge variant="gold">Active</Badge>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <h3 className="text-base font-semibold text-slate-100">{card.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{card.description}</p>
        </div>

        {card.isAvailable && (
          <div className="mt-auto pt-2">
            <span className="text-xs font-medium text-brand-primary flex items-center gap-1">
              Claim reward
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        )}
      </Card>

      {!card.isAvailable && (
        <div className="absolute inset-0 rounded-2xl flex items-center justify-center">
          <div className="rounded-full bg-slate-800/80 border border-slate-700 px-4 py-2 backdrop-blur-sm">
            <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase">Coming Soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
