import { NextResponse } from "next/server";

const LEVEL_THRESHOLDS = [0, 500, 1500, 3500, 7500, 15000];

function resolveLevel(points: number): { level: number; nextLevelAt: number | null } {
  let level = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (points >= LEVEL_THRESHOLDS[i]) level = i + 1;
  }
  const nextLevelAt = LEVEL_THRESHOLDS[level] ?? null;
  return { level, nextLevelAt };
}

export async function GET() {
  await new Promise<void>((resolve) => setTimeout(resolve, 200));

  const totalPoints = 350;
  const { level, nextLevelAt } = resolveLevel(totalPoints);

  return NextResponse.json({ totalPoints, level, nextLevelAt });
}
