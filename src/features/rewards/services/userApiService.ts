import { fetcher } from "@/lib/api/fetcher";
import type {
  CheckinStatusResponse,
  DailyCheckinResponse,
  PointsSummaryResponse,
} from "@/features/rewards/types/rewards.types";

const BASE_URL = "/api/user/points";

export const userApiService = {
  getCheckinStatus: (): Promise<CheckinStatusResponse> =>
    fetcher<CheckinStatusResponse>(`${BASE_URL}/checkin-status`),

  claimDailyCheckin: (): Promise<DailyCheckinResponse> =>
    fetcher<DailyCheckinResponse>(`${BASE_URL}/daily-checkin`, {
      method: "POST",
    }),

  getPointsSummary: (): Promise<PointsSummaryResponse> =>
    fetcher<PointsSummaryResponse>(`${BASE_URL}/summary`),
};
