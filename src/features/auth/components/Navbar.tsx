"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { PointsDisplay } from "@/features/rewards/components/PointsDisplay";

function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-dark-border bg-brand-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl">✨</span>
          <span className="text-sm font-bold tracking-tight text-white group-hover:text-brand-primary transition-colors">
            MagicEnd
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              <PointsDisplay />
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-brand-dark-border bg-brand-dark-card px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-300">
                  {truncateAddress(user.address)}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-lg border border-brand-dark-border px-3 py-1.5 text-xs font-medium text-slate-400 hover:border-red-500/40 hover:text-red-400 transition-all duration-200"
              >
                Disconnect
              </button>
            </>
          ) : (
            <Link
              href="/user/login"
              className="rounded-lg bg-brand-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-secondary transition-colors"
            >
              Connect Wallet
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
