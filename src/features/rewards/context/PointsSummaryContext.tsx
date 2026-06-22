"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { userApiService } from "@/features/rewards/services/userApiService";
import { ApiError } from "@/lib/api/fetcher";
import type { PointsSummaryResponse } from "@/features/rewards/types/rewards.types";
import { useAuth } from "@/features/auth/hooks/useAuth";

type FetchStatus = "idle" | "loading" | "success" | "error";

interface PointsSummaryContextValue {
  status: FetchStatus;
  data: PointsSummaryResponse | null;
  error: string | null;
  refetch: () => Promise<void>;
}

const PointsSummaryContext = createContext<PointsSummaryContextValue | null>(null);

export function PointsSummaryProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [status, setStatus] = useState<FetchStatus>("idle");
  const [data, setData] = useState<PointsSummaryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    if (!isAuthenticated) return;
    setStatus("loading");
    setError(null);
    try {
      const result = await userApiService.getPointsSummary();
      setData(result);
      setStatus("success");
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Failed to load points.";
      setError(message);
      setStatus("error");
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      refetch();
    } else {
      setData(null);
      setStatus("idle");
    }
  }, [isAuthenticated, refetch]);

  return (
    <PointsSummaryContext.Provider value={{ status, data, error, refetch }}>
      {children}
    </PointsSummaryContext.Provider>
  );
}

export function usePointsSummaryContext(): PointsSummaryContextValue {
  const ctx = useContext(PointsSummaryContext);
  if (!ctx) throw new Error("usePointsSummaryContext must be used within PointsSummaryProvider");
  return ctx;
}
