import { render, screen } from "@testing-library/react";
import { CheckinStatusPanel } from "@/features/rewards/components/CheckinStatusPanel";
import type { CheckinStatusResponse } from "@/features/rewards/types/rewards.types";

function buildData(overrides: Partial<CheckinStatusResponse> = {}): CheckinStatusResponse {
  return {
    hasCheckedInToday: false,
    lastCheckinDate: "2026-06-21",
    rewardAmount: 50,
    streak: 7,
    ...overrides,
  };
}

describe("CheckinStatusPanel", () => {
  it("displays the reward amount in points", () => {
    render(<CheckinStatusPanel data={buildData()} />);
    expect(screen.getByText("+50")).toBeInTheDocument();
  });

  it("renders the streak badge with the correct count", () => {
    render(<CheckinStatusPanel data={buildData({ streak: 7 })} />);
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("does not show the already-claimed banner when hasCheckedInToday is false", () => {
    render(<CheckinStatusPanel data={buildData({ hasCheckedInToday: false })} />);
    expect(screen.queryByText(/already claimed today/i)).not.toBeInTheDocument();
  });

  it("shows the already-claimed banner when hasCheckedInToday is true", () => {
    render(<CheckinStatusPanel data={buildData({ hasCheckedInToday: true })} />);
    expect(screen.getByText(/already claimed today/i)).toBeInTheDocument();
  });

  it("shows Never when lastCheckinDate is null", () => {
    render(<CheckinStatusPanel data={buildData({ lastCheckinDate: null })} />);
    expect(screen.getByText("Never")).toBeInTheDocument();
  });
});
