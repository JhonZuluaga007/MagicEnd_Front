"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AuthGuard } from "@/features/auth/components/AuthGuard";
import { useCheckinStatus } from "@/features/rewards/hooks/useCheckinStatus";
import { useDailyCheckin } from "@/features/rewards/hooks/useDailyCheckin";
import { CheckinStatusPanel } from "@/features/rewards/components/CheckinStatusPanel";
import { ClaimButton } from "@/features/rewards/components/ClaimButton";
import { LevelProgressBar } from "@/features/rewards/components/LevelProgressBar";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { FullPageSpinner } from "@/components/ui/Spinner";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { usePointsSummaryContext } from "@/features/rewards/context/PointsSummaryContext";

export default function DailyLoginPage() {
  return (
    <AuthGuard>
      <DailyLoginContent />
    </AuthGuard>
  );
}

function DailyLoginContent() {
  const { user } = useAuth();
  const { status: fetchStatus, data, error: fetchError, refetch } = useCheckinStatus();
  const { status: claimStatus, result, error: claimError, claim } = useDailyCheckin();
  const { data: summaryData, refetch: refetchSummary } = usePointsSummaryContext();

  useEffect(() => {
    if (claimStatus === "success") {
      refetch();
      refetchSummary();
    }
  }, [claimStatus, refetch, refetchSummary]);

  const alreadyClaimed =
    data?.hasCheckedInToday === true || claimStatus === "success";

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300 transition-colors">
          Rewards
        </Link>
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-300">Daily Login Bonus</span>
      </nav>

      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary/10 text-3xl shrink-0">
          🎁
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Daily Login Bonus</h1>
          {user && (
            <p className="text-sm text-slate-400">
              Welcome back,{" "}
              <span className="font-medium text-slate-300">{user.username}</span>
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {fetchStatus === "loading" && <FullPageSpinner />}

        {fetchStatus === "error" && fetchError && (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <StatusMessage type="error" message={fetchError} />
            <button
              onClick={refetch}
              className="text-sm text-brand-primary hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {fetchStatus === "success" && data && (
          <CheckinStatusPanel data={data} />
        )}

        {claimStatus === "success" && result && (
          <StatusMessage
            type="success"
            message={`+${result.pointsEarned} points earned! You're on a ${result.newStreak}-day streak.`}
          />
        )}

        {claimStatus === "error" && claimError && (
          <StatusMessage type="error" message={claimError} />
        )}

        {fetchStatus === "success" && (
          <div className="pt-2">
            <ClaimButton
              onClaim={claim}
              isLoading={claimStatus === "loading"}
              isDisabled={alreadyClaimed || claimStatus === "loading"}
              alreadyClaimed={alreadyClaimed}
            />
          </div>
        )}

        {summaryData && (
          <div className="pt-2 border-t border-brand-dark-border">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
              Your Progress
            </p>
            <LevelProgressBar data={summaryData} />
          </div>
        )}
      </div>
    </main>
  );
}
