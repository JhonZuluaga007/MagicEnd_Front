import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ClaimButton } from "@/features/rewards/components/ClaimButton";

describe("ClaimButton", () => {
  const noop = jest.fn();

  beforeEach(() => noop.mockClear());

  it("renders an enabled Claim Reward button in the default state", () => {
    render(
      <ClaimButton
        onClaim={noop}
        isLoading={false}
        isDisabled={false}
        alreadyClaimed={false}
      />
    );
    const btn = screen.getByRole("button", { name: /claim reward/i });
    expect(btn).not.toBeDisabled();
  });

  it("calls onClaim when clicked", async () => {
    render(
      <ClaimButton
        onClaim={noop}
        isLoading={false}
        isDisabled={false}
        alreadyClaimed={false}
      />
    );
    await userEvent.click(screen.getByRole("button", { name: /claim reward/i }));
    expect(noop).toHaveBeenCalledTimes(1);
  });

  it("shows Claiming... and is disabled while loading", () => {
    render(
      <ClaimButton
        onClaim={noop}
        isLoading={true}
        isDisabled={true}
        alreadyClaimed={false}
      />
    );
    expect(screen.getByRole("button", { name: /claiming/i })).toBeDisabled();
  });

  it("shows Claimed Today and is disabled when already claimed", () => {
    render(
      <ClaimButton
        onClaim={noop}
        isLoading={false}
        isDisabled={true}
        alreadyClaimed={true}
      />
    );
    const btn = screen.getByRole("button", { name: /claimed today/i });
    expect(btn).toBeDisabled();
  });

  it("does not call onClaim when the button is disabled", async () => {
    render(
      <ClaimButton
        onClaim={noop}
        isLoading={false}
        isDisabled={true}
        alreadyClaimed={false}
      />
    );
    const btn = screen.getByRole("button");
    await userEvent.click(btn);
    expect(noop).not.toHaveBeenCalled();
  });
});
