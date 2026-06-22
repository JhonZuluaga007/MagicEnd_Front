export interface RewardCardData {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  requiresAuth: boolean;
  isAvailable: boolean;
}

export interface CheckinStatusResponse {
  hasCheckedInToday: boolean;
  lastCheckinDate: string | null;
  rewardAmount: number;
  streak: number;
}

export interface DailyCheckinResponse {
  success: boolean;
  pointsEarned: number;
  newStreak: number;
}

export interface PointsSummaryResponse {
  totalPoints: number;
  level: number;
  nextLevelAt: number | null;
}

export interface ApiErrorBody {
  message: string;
  code: string;
}
