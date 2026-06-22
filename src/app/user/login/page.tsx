"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { WalletConnectButton } from "@/features/auth/components/WalletConnectButton";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { FullPageSpinner } from "@/components/ui/Spinner";

const MOCK_WALLETS = [
  { id: "metamask", name: "MetaMask", icon: "🦊" },
  { id: "phantom", name: "Phantom", icon: "👻" },
  { id: "coinbase", name: "Coinbase Wallet", icon: "🔵" },
  { id: "walletconnect", name: "WalletConnect", icon: "🔗" },
];

function generateMockAddress(): string {
  const chars = "0123456789abcdef";
  let address = "0x";
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)];
  }
  return address;
}

function LoginContent() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";

  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace(redirect);
    }
  }, [isAuthenticated, isLoading, redirect, router]);

  const handleConnect = async (walletId: string) => {
    setConnectingWallet(walletId);
    setError(null);
    try {
      const address = generateMockAddress();
      await login(address);
      router.replace(redirect);
    } catch {
      setError("Failed to connect wallet. Please try again.");
      setConnectingWallet(null);
    }
  };

  if (isLoading || isAuthenticated) return null;

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary/10 text-3xl">
            🔐
          </div>
          <h1 className="text-2xl font-bold text-white">Connect Your Wallet</h1>
          <p className="mt-2 text-sm text-slate-400">
            Connect a wallet to access your rewards and start earning points.
          </p>
        </div>

        {error && (
          <StatusMessage type="error" message={error} className="mb-4" />
        )}

        <div className="flex flex-col gap-3">
          {MOCK_WALLETS.map((wallet) => (
            <WalletConnectButton
              key={wallet.id}
              walletName={wallet.name}
              icon={wallet.icon}
              onClick={() => handleConnect(wallet.id)}
              isConnecting={connectingWallet === wallet.id}
            />
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          By connecting, you agree to our{" "}
          <span className="text-brand-primary cursor-pointer hover:underline">Terms of Service</span>
          {" "}and{" "}
          <span className="text-brand-primary cursor-pointer hover:underline">Privacy Policy</span>.
        </p>

        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-center text-xs text-slate-500">
            <span className="text-slate-400 font-medium">New to wallets?</span>{" "}
            Wallets are used to interact with Web3 apps. They store your digital assets and let you sign transactions securely.
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<FullPageSpinner />}>
      <LoginContent />
    </Suspense>
  );
}
