type MessageType = "success" | "error" | "info";

interface StatusMessageProps {
  type: MessageType;
  message: string;
  className?: string;
}

const styles: Record<MessageType, { wrapper: string; icon: string }> = {
  success: {
    wrapper: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    icon: "✓",
  },
  error: {
    wrapper: "bg-red-500/10 border-red-500/20 text-red-400",
    icon: "✕",
  },
  info: {
    wrapper: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    icon: "ℹ",
  },
};

export function StatusMessage({ type, message, className = "" }: StatusMessageProps) {
  const { wrapper, icon } = styles[type];
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm animate-fade-in ${wrapper} ${className}`}
      role="alert"
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current/10 font-bold text-xs">
        {icon}
      </span>
      <p>{message}</p>
    </div>
  );
}
