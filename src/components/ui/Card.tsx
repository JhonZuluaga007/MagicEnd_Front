interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className = "", onClick }: CardProps) {
  const interactive = onClick !== undefined;
  return (
    <div
      onClick={onClick}
      className={`
        rounded-2xl border border-brand-dark-border bg-brand-dark-card
        ${interactive ? "cursor-pointer hover:border-brand-primary/50 hover:shadow-lg hover:shadow-brand-primary/10 transition-all duration-200" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
