"use client";

import { AuthProvider } from "@/features/auth/context/AuthContext";
import { PointsSummaryProvider } from "@/features/rewards/context/PointsSummaryContext";

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AuthProvider>
      <PointsSummaryProvider>{children}</PointsSummaryProvider>
    </AuthProvider>
  );
}
