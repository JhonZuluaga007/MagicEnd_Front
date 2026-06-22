import { render, screen } from "@testing-library/react";
import { LevelProgressBar } from "@/features/rewards/components/LevelProgressBar";
import type { PointsSummaryResponse } from "@/features/rewards/types/rewards.types";

function buildData(overrides: Partial<PointsSummaryResponse> = {}): PointsSummaryResponse {
  return { totalPoints: 350, level: 1, nextLevelAt: 500, ...overrides };
}

describe("LevelProgressBar", () => {
  it("shows current level and points to next level", () => {
    render(<LevelProgressBar data={buildData()} />);
    expect(screen.getByText(/level 1/i)).toBeInTheDocument();
    expect(screen.getByText(/150/)).toBeInTheDocument();
    expect(screen.getByText(/pts to level 2/i)).toBeInTheDocument();
  });

  it("shows current and target point labels", () => {
    render(<LevelProgressBar data={buildData()} />);
    expect(screen.getByText("350 pts")).toBeInTheDocument();
    expect(screen.getByText("500 pts")).toBeInTheDocument();
  });

  it("renders max level badge and hides next-level label when nextLevelAt is null", () => {
    render(
      <LevelProgressBar data={buildData({ level: 6, totalPoints: 15000, nextLevelAt: null })} />
    );
    expect(screen.getByText(/max/i)).toBeInTheDocument();
    expect(screen.queryByText(/pts to level/i)).not.toBeInTheDocument();
  });

  it("renders the progress bar element", () => {
    const { container } = render(<LevelProgressBar data={buildData()} />);
    const bar = container.querySelector(".bg-gradient-to-r");
    expect(bar).toBeInTheDocument();
  });

  it("sets progress bar width proportionally to points earned in the current level", () => {
    const { container } = render(
      <LevelProgressBar data={buildData({ totalPoints: 250, nextLevelAt: 500 })} />
    );
    const bar = container.querySelector<HTMLElement>(".bg-gradient-to-r");
    expect(bar?.style.width).toBe("50%");
  });
});
