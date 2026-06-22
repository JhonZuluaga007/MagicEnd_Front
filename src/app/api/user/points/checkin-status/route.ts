import { NextResponse } from "next/server";

export async function GET() {
  await new Promise<void>((resolve) => setTimeout(resolve, 300));

  const now = new Date();
  const today = now.toISOString().split("T")[0];
  const yesterday = new Date(now.getTime() - 86400000).toISOString().split("T")[0];

  const hasCheckedInToday = now.getMinutes() % 2 === 0;

  return NextResponse.json({
    hasCheckedInToday,
    lastCheckinDate: hasCheckedInToday ? today : yesterday,
    rewardAmount: 50,
    streak: 7,
  });
}
