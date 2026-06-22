# MagicEnd Front

Frontend implementation of the **Unlock Premium Rewards** section, featuring a fully wired Daily Login Bonus flow with auth gating, mock API integration, and real-time UI state management.

## Stack

- **Next.js 14** — App Router, server components, API route handlers
- **TypeScript** — strict mode throughout
- **Tailwind CSS** — custom design tokens, dark theme
- **React Context API** — auth state, points summary
- **Jest + React Testing Library** — unit tests

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
├── app/                          # Next.js App Router pages and API routes
│   ├── page.tsx                  # Home — reward card grid
│   ├── user/login/               # Wallet connect auth page
│   ├── rewards/daily-login/      # Daily Login Bonus page
│   └── api/user/points/          # Mock API route handlers
│       ├── checkin-status/       # GET — current reward status
│       ├── daily-checkin/        # POST — claim daily reward
│       └── summary/              # GET — total points and level
├── features/
│   ├── auth/                     # Auth context, guard, login components
│   └── rewards/                  # Reward types, hooks, services, components
├── components/ui/                # Shared primitives: Button, Card, Badge, Spinner, StatusMessage
├── lib/api/                      # Typed fetch wrapper with ApiError
└── providers/                    # AppProviders composition root
```

---

## Authentication

Auth is mocked client-side via `AuthContext` with localStorage persistence.

**To sign in:** navigate to `/user/login` and click any wallet option (MetaMask, Phantom, Coinbase Wallet, WalletConnect). A mock wallet address is generated and the session persists across page reloads.

**To sign out:** click "Disconnect" in the navbar.

---

## Feature: Daily Login Bonus

**Route:** `/rewards/daily-login`

The complete user flow:

1. User visits the home page (`/`) and sees the four reward cards.
2. Clicking **Daily Login Bonus** triggers an auth check.
   - Not authenticated → redirects to `/user/login?redirect=/rewards/daily-login`
   - Authenticated → navigates directly to the reward page
3. The page fetches current check-in status from `GET /api/user/points/checkin-status`.
4. The user clicks **Claim Reward**, which calls `POST /api/user/points/daily-checkin`.
5. On success, the UI shows earned points, updates the streak, refreshes the check-in status, and syncs the navbar balance — all without a page reload.

### UI states

| State | Description |
|---|---|
| Loading | Spinner while `GET /checkin-status` resolves |
| Unclaimed | Claim button active, reward amount and streak shown |
| Claiming | Button disabled with spinner during POST |
| Success | Points earned banner; button switches to "Claimed Today" |
| Already claimed | Amber banner on load; button disabled from the start |
| Fetch error | Error message with retry link |
| Claim error | Error message; button re-enabled for retry |
| Unauthenticated | `AuthGuard` redirects to login before content renders |

---

## Mock APIs

| Endpoint | Method | Behaviour |
|---|---|---|
| `/api/user/points/checkin-status` | GET | 300ms latency. `hasCheckedInToday` alternates by minute parity for easy demo. |
| `/api/user/points/daily-checkin` | POST | 800ms latency. 10% chance of 503 to exercise the error state. |
| `/api/user/points/summary` | GET | 200ms latency. Returns total points, level, and next level threshold. |

---

## Running Tests

```bash
npm test                  # run all tests
npm run test:watch        # watch mode
npm run test:coverage     # coverage report
```

**Test coverage includes:**

- `fetcher` — successful response, error response, unparseable body, header merging
- `AuthContext` — localStorage hydration, login, logout, provider guard
- `useCheckinStatus` — loading → success, loading → error, refetch
- `useDailyCheckin` — idle → success, idle → error, error reset on retry
- `ClaimButton` — all render states, click behaviour, disabled prevention
- `CheckinStatusPanel` — reward amount, streak, claimed banner, null date
- `LevelProgressBar` — progress percentage, max level, point labels

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Jest unit tests |
| `npm run test:coverage` | Tests with coverage report |
