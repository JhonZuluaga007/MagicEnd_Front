import { Button } from "@/components/ui/Button";

interface ClaimButtonProps {
  onClaim: () => void;
  isLoading: boolean;
  isDisabled: boolean;
  alreadyClaimed: boolean;
}

export function ClaimButton({
  onClaim,
  isLoading,
  isDisabled,
  alreadyClaimed,
}: ClaimButtonProps) {
  if (alreadyClaimed) {
    return (
      <Button variant="ghost" disabled className="w-full sm:w-auto" size="lg">
        ✓ Claimed Today
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      size="lg"
      onClick={onClaim}
      isLoading={isLoading}
      disabled={isDisabled}
      className="w-full sm:w-auto"
    >
      {isLoading ? "Claiming..." : "Claim Reward"}
    </Button>
  );
}
