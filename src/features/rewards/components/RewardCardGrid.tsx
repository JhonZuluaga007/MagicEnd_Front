"use client";

import { useRouter } from "next/navigation";
import { RewardCard } from "./RewardCard";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { RewardCardData } from "@/features/rewards/types/rewards.types";

const REWARD_CARDS: RewardCardData[] = [
  {
    id: "daily-login",
    title: "Daily Login Bonus",
    description: "Check in every day to earn points and build your streak. Longer streaks unlock bigger rewards.",
    icon: "🎁",
    href: "/rewards/daily-login",
    requiresAuth: true,
    isAvailable: true,
  },
  {
    id: "trading-milestones",
    title: "Trading Milestones",
    description: "Hit trading volume targets to unlock tiered point multipliers and exclusive badges.",
    icon: "📈",
    href: "#",
    requiresAuth: true,
    isAvailable: false,
  },
  {
    id: "community-quests",
    title: "Community Quests",
    description: "Complete community challenges to earn bonus points and climb the leaderboard.",
    icon: "🏆",
    href: "#",
    requiresAuth: true,
    isAvailable: false,
  },
  {
    id: "membership-program",
    title: "Membership Program",
    description: "Upgrade your membership tier to enjoy elevated rewards, reduced fees, and priority access.",
    icon: "👑",
    href: "#",
    requiresAuth: false,
    isAvailable: false,
  },
];

export function RewardCardGrid() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleCardClick = (card: RewardCardData) => {
    if (card.requiresAuth && !isAuthenticated) {
      router.push(`/user/login?redirect=${encodeURIComponent(card.href)}`);
      return;
    }
    router.push(card.href);
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {REWARD_CARDS.map((card) => (
        <RewardCard key={card.id} card={card} onClick={handleCardClick} />
      ))}
    </div>
  );
}
