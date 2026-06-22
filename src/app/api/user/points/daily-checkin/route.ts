import { NextResponse } from "next/server";

export async function POST() {
  await new Promise<void>((resolve) => setTimeout(resolve, 800));

  if (Math.random() < 0.1) {
    return NextResponse.json(
      {
        success: false,
        message: "Service temporarily unavailable. Please try again.",
        code: "SERVICE_ERROR",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    success: true,
    pointsEarned: 50,
    newStreak: 8,
  });
}
