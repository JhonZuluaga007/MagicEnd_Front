import { Spinner } from "@/components/ui/Spinner";

interface WalletConnectButtonProps {
  walletName: string;
  icon: string;
  onClick: () => void;
  isConnecting: boolean;
}

export function WalletConnectButton({
  walletName,
  icon,
  onClick,
  isConnecting,
}: WalletConnectButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isConnecting}
      className="flex w-full items-center justify-between rounded-xl border border-brand-dark-border bg-brand-dark-card px-4 py-4 transition-all duration-200 hover:border-brand-primary/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="text-sm font-medium text-slate-200">{walletName}</span>
      </div>
      {isConnecting ? (
        <Spinner size="sm" className="text-brand-primary" />
      ) : (
        <svg
          className="h-4 w-4 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      )}
    </button>
  );
}
