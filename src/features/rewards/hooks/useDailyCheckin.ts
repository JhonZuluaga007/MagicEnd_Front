"use client";

import { useCallback, useState } from "react";
import { userApiService } from "@/features/rewards/services/userApiService";
import { ApiError } from "@/lib/api/fetcher";
import type { DailyCheckinResponse } from "@/features/rewards/types/rewards.types";

type ClaimStatus = "idle" | "loading" | "success" | "error";

export function useDailyCheckin() {
  const [status, setStatus] = useState<ClaimStatus>("idle");
  const [result, setResult] = useState<DailyCheckinResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const claim = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await userApiService.claimDailyCheckin();
      setResult(data);
      setStatus("success");
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Claim failed. Please try again.";
      setError(message);
      setStatus("error");
    }
  }, []);

  return { status, result, error, claim };
}
