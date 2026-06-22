import { render, screen, act, waitFor, fireEvent } from "@testing-library/react";
import { AuthProvider, useAuthContext } from "@/features/auth/context/AuthContext";

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, "localStorage", { value: localStorageMock });

function TestConsumer() {
  const { user, isAuthenticated, isLoading, login, logout } = useAuthContext();
  return (
    <div>
      <span data-testid="loading">{String(isLoading)}</span>
      <span data-testid="authenticated">{String(isAuthenticated)}</span>
      <span data-testid="username">{user?.username ?? "none"}</span>
      <button onClick={() => login("0xabc123def456")}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

function renderWithProvider() {
  return render(
    <AuthProvider>
      <TestConsumer />
    </AuthProvider>
  );
}

describe("AuthProvider", () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runAllTimers();
    jest.useRealTimers();
  });

  it("resolves to unauthenticated when localStorage is empty", async () => {
    renderWithProvider();
    await act(async () => { jest.runAllTimers(); });

    expect(screen.getByTestId("loading").textContent).toBe("false");
    expect(screen.getByTestId("authenticated").textContent).toBe("false");
  });

  it("hydrates user from localStorage on mount", async () => {
    const stored = { id: "1", address: "0xabc", username: "user_abc" };
    localStorageMock.setItem("auth_user", JSON.stringify(stored));

    renderWithProvider();
    await act(async () => { jest.runAllTimers(); });

    expect(screen.getByTestId("authenticated").textContent).toBe("true");
    expect(screen.getByTestId("username").textContent).toBe("user_abc");
  });

  it("login sets user and persists to localStorage after simulated delay", async () => {
    renderWithProvider();
    await act(async () => { jest.runAllTimers(); });

    act(() => { fireEvent.click(screen.getByText("Login")); });
    await act(async () => { jest.runAllTimers(); });

    await waitFor(() =>
      expect(screen.getByTestId("authenticated").textContent).toBe("true")
    );

    const stored = JSON.parse(localStorageMock.getItem("auth_user") ?? "{}");
    expect(stored.address).toBe("0xabc123def456");
    expect(stored.username).toMatch(/^user_/);
  });

  it("logout clears user state and removes entry from localStorage", async () => {
    const stored = { id: "1", address: "0xabc", username: "user_abc" };
    localStorageMock.setItem("auth_user", JSON.stringify(stored));

    renderWithProvider();
    await act(async () => { jest.runAllTimers(); });
    expect(screen.getByTestId("authenticated").textContent).toBe("true");

    act(() => { fireEvent.click(screen.getByText("Logout")); });

    expect(screen.getByTestId("authenticated").textContent).toBe("false");
    expect(screen.getByTestId("username").textContent).toBe("none");
    expect(localStorageMock.getItem("auth_user")).toBeNull();
  });

  it("useAuthContext throws when called outside AuthProvider", () => {
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});
    let caughtError: Error | null = null;

    function Thrower() {
      try { useAuthContext(); } catch (e) { caughtError = e as Error; }
      return null;
    }

    render(<Thrower />);
    expect(caughtError?.message).toBe("useAuthContext must be used within AuthProvider");
    consoleError.mockRestore();
  });
});
