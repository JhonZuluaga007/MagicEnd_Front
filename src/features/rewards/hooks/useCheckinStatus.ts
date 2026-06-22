"use client";

import { useCallback, useEffect, useState } from "react";
import { userApiService } from "@/features/rewards/services/userApiService";
import { ApiError } from "@/lib/api/fetcher";
import type { CheckinStatusResponse } from "@/features/rewards/types/rewards.types";

type FetchStatus = "idle" | "loading" | "success" | "error";

interface State {
  status: FetchStatus;
  data: CheckinStatusResponse | null;
  error: string | null;
}

export function useCheckinStatus() {
  const [state, setState] = useState<State>({
    status: "idle",
    data: null,
    error: null,
  });

  const fetchStatus = useCallback(async () => {
    setState((prev) => ({ ...prev, status: "loading", error: null }));
    try {
      const data = await userApiService.getCheckinStatus();
      setState({ status: "success", data, error: null });
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Failed to load reward status.";
      setState({ status: "error", data: null, error: message });
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  return { ...state, refetch: fetchStatus };
}
