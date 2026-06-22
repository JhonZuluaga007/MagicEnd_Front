import { renderHook, waitFor } from "@testing-library/react";
import { useCheckinStatus } from "@/features/rewards/hooks/useCheckinStatus";
import { userApiService } from "@/features/rewards/services/userApiService";
import { ApiError } from "@/lib/api/fetcher";

jest.mock("@/features/rewards/services/userApiService");

const mockGetCheckinStatus = userApiService.getCheckinStatus as jest.Mock;

const mockStatusData = {
  hasCheckedInToday: false,
  lastCheckinDate: "2026-06-21",
  rewardAmount: 50,
  streak: 7,
};

describe("useCheckinStatus", () => {
  beforeEach(() => {
    mockGetCheckinStatus.mockClear();
  });

  it("starts in loading state and resolves to success", async () => {
    mockGetCheckinStatus.mockResolvedValueOnce(mockStatusData);

    const { result } = renderHook(() => useCheckinStatus());

    expect(result.current.status).toBe("loading");

    await waitFor(() => expect(result.current.status).toBe("success"));

    expect(result.current.data).toEqual(mockStatusData);
    expect(result.current.error).toBeNull();
  });

  it("transitions to error state when the API call fails", async () => {
    mockGetCheckinStatus.mockRejectedValueOnce(
      new ApiError(503, "SERVICE_ERROR", "Service temporarily unavailable")
    );

    const { result } = renderHook(() => useCheckinStatus());

    await waitFor(() => expect(result.current.status).toBe("error"));

    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe("Service temporarily unavailable");
  });

  it("uses a generic error message for non-ApiError failures", async () => {
    mockGetCheckinStatus.mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useCheckinStatus());

    await waitFor(() => expect(result.current.status).toBe("error"));

    expect(result.current.error).toBe("Failed to load reward status.");
  });

  it("refetch re-runs the API call and updates data", async () => {
    mockGetCheckinStatus
      .mockResolvedValueOnce(mockStatusData)
      .mockResolvedValueOnce({ ...mockStatusData, hasCheckedInToday: true });

    const { result } = renderHook(() => useCheckinStatus());
    await waitFor(() => expect(result.current.status).toBe("success"));
    expect(result.current.data?.hasCheckedInToday).toBe(false);

    await result.current.refetch();

    await waitFor(() =>
      expect(result.current.data?.hasCheckedInToday).toBe(true)
    );
    expect(mockGetCheckinStatus).toHaveBeenCalledTimes(2);
  });
});
