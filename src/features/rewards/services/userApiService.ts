import { fetcher } from "@/lib/api/fetcher";
import type {
  CheckinStatusResponse,
  DailyCheckinResponse,
} from "@/features/rewards/types/rewards.types";

const BASE_URL = "/api/user/points";

export const userApiService = {
  getCheckinStatus: (): Promise<CheckinStatusResponse> =>
    fetcher<CheckinStatusResponse>(`${BASE_URL}/checkin-status`),

  claimDailyCheckin: (): Promise<DailyCheckinResponse> =>
    fetcher<DailyCheckinResponse>(`${BASE_URL}/daily-checkin`, {
      method: "POST",
    }),
};
