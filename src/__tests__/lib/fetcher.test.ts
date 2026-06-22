import { ApiError, fetcher } from "@/lib/api/fetcher";

const mockFetch = jest.fn();
global.fetch = mockFetch;

describe("ApiError", () => {
  it("extends Error with statusCode and code properties", () => {
    const err = new ApiError(404, "NOT_FOUND", "Resource not found");
    expect(err).toBeInstanceOf(Error);
    expect(err.name).toBe("ApiError");
    expect(err.statusCode).toBe(404);
    expect(err.code).toBe("NOT_FOUND");
    expect(err.message).toBe("Resource not found");
  });
});

describe("fetcher", () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  it("returns parsed JSON on a successful response", async () => {
    const payload = { totalPoints: 350, level: 1 };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => payload,
    });

    const result = await fetcher<typeof payload>("/api/user/points/summary");
    expect(result).toEqual(payload);
    expect(mockFetch).toHaveBeenCalledWith("/api/user/points/summary", expect.any(Object));
  });

  it("merges Content-Type header with provided options", async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({}) });

    await fetcher("/api/test", { method: "POST" });

    expect(mockFetch).toHaveBeenCalledWith(
      "/api/test",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({ "Content-Type": "application/json" }),
      })
    );
  });

  it("throws ApiError with status and code on non-2xx response", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => ({ code: "SERVICE_ERROR", message: "Unavailable" }),
    });

    await expect(fetcher("/api/user/points/daily-checkin")).rejects.toMatchObject({
      name: "ApiError",
      statusCode: 503,
      code: "SERVICE_ERROR",
      message: "Unavailable",
    });
  });

  it("throws ApiError with UNKNOWN_ERROR fallback when body is not parseable", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => { throw new Error("parse error"); },
    });

    await expect(fetcher("/api/error")).rejects.toMatchObject({
      name: "ApiError",
      statusCode: 500,
      code: "UNKNOWN_ERROR",
    });
  });
});
