import { act, renderHook } from "@testing-library/react";
import { useDailyCheckin } from "@/features/rewards/hooks/useDailyCheckin";
import { userApiService } from "@/features/rewards/services/userApiService";
import { ApiError } from "@/lib/api/fetcher";

jest.mock("@/features/rewards/services/userApiService");

const mockClaimDailyCheckin = userApiService.claimDailyCheckin as jest.Mock;

describe("useDailyCheckin", () => {
  beforeEach(() => {
    mockClaimDailyCheckin.mockClear();
  });

  it("starts idle", () => {
    const { result } = renderHook(() => useDailyCheckin());
    expect(result.current.status).toBe("idle");
    expect(result.current.result).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it("transitions idle → loading → success on a successful claim", async () => {
    const payload = { success: true, pointsEarned: 50, newStreak: 8 };
    mockClaimDailyCheckin.mockResolvedValueOnce(payload);

    const { result } = renderHook(() => useDailyCheckin());

    await act(async () => {
      await result.current.claim();
    });

    expect(result.current.status).toBe("success");
    expect(result.current.result).toEqual(payload);
    expect(result.current.error).toBeNull();
  });

  it("transitions to error state and surfaces API message on failure", async () => {
    mockClaimDailyCheckin.mockRejectedValueOnce(
      new ApiError(503, "SERVICE_ERROR", "Service temporarily unavailable. Please try again.")
    );

    const { result } = renderHook(() => useDailyCheckin());

    await act(async () => {
      await result.current.claim();
    });

    expect(result.current.status).toBe("error");
    expect(result.current.error).toBe(
      "Service temporarily unavailable. Please try again."
    );
    expect(result.current.result).toBeNull();
  });

  it("uses a generic error message for non-ApiError failures", async () => {
    mockClaimDailyCheckin.mockRejectedValueOnce(new Error("timeout"));

    const { result } = renderHook(() => useDailyCheckin());

    await act(async () => {
      await result.current.claim();
    });

    expect(result.current.status).toBe("error");
    expect(result.current.error).toBe("Claim failed. Please try again.");
  });

  it("resets error state on subsequent claim attempt", async () => {
    mockClaimDailyCheckin
      .mockRejectedValueOnce(new ApiError(503, "ERR", "fail"))
      .mockResolvedValueOnce({ success: true, pointsEarned: 50, newStreak: 8 });

    const { result } = renderHook(() => useDailyCheckin());

    await act(async () => { await result.current.claim(); });
    expect(result.current.status).toBe("error");

    await act(async () => { await result.current.claim(); });
    expect(result.current.status).toBe("success");
    expect(result.current.error).toBeNull();
  });
});
