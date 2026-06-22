"use client";

import { useCallback, useEffect, useState } from "react";
import { userApiService } from "@/features/rewards/services/userApiService";
import { ApiError } from "@/lib/api/fetcher";
import type { PointsSummaryResponse } from "@/features/rewards/types/rewards.types";

type FetchStatus = "idle" | "loading" | "success" | "error";

interface State {
  status: FetchStatus;
  data: PointsSummaryResponse | null;
  error: string | null;
}

export function usePointsSummary() {
  const [state, setState] = useState<State>({
    status: "idle",
    data: null,
    error: null,
  });

  const fetch = useCallback(async () => {
    setState((prev) => ({ ...prev, status: "loading", error: null }));
    try {
      const data = await userApiService.getPointsSummary();
      setState({ status: "success", data, error: null });
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Failed to load points.";
      setState({ status: "error", data: null, error: message });
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { ...state, refetch: fetch };
}
