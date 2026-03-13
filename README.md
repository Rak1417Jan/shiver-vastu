# Unified Vastu Platform

Single codebase merging **customer** (Vastu seekers) and **expert/subscriber** (Vastu consultants) with a shared public landing page.

## Flow

- **vastu.com (/)** → Public landing page (marketing, no auth).
- **Navbar:** Sign up | Login. Logged-in users see "My account" / "Dashboard" and Logout.
- **Login / Sign up:** Choose role (Customer or Vastu Expert). After submit → Customer goes to `/home`, Expert to `/expert/dashboard`.
- **Customer panel:** `/home`, `/astrologers`, `/bookings`, `/wallet`, `/panchang`, etc. (auth + role = customer).
- **Expert panel:** All under `/expert/*` (e.g. `/expert/dashboard`, `/expert/bookings`, `/expert/earnings`). Auth + role = expert.

## Tech

- Next.js 14 (App Router), React, TypeScript, Tailwind CSS.
- Static UI only (no DB/API). Auth is `localStorage` (`vastu-auth`, `vastu-user-type`).

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Login** or **Sign up**, pick Customer or Vastu Expert, and you’ll be redirected to the right panel.

## Structure

- `src/app/(landing)/` — Public landing and pages (/, /about, /contact, /terms, /privacy).
- `src/app/(auth)/` — Login, register, forgot-password, verify-otp.
- `src/app/(customer)/` — Customer app (home, astrologers, bookings, wallet, etc.).
- `src/app/(expert)/expert/` — Expert app (dashboard, bookings, earnings, etc.) under `/expert/*`.
- `src/components/landing/` — Landing navbar.
- `src/components/customer/` — Customer navbar, bottom nav, auth guard.
- `src/components/expert/` — Expert sidebar, topbar, auth guard.
- `src/components/shared/` — Footer, UI primitives, AstrologerCard, PanchangWidget.
- `src/data/` — Mock data and expert nav config.
- `src/lib/constants.ts` — `AUTH_STORAGE_KEY`, `USER_TYPE_KEY` (`customer` | `expert`).

See **../IMPLEMENTATION_PLAN.md** for the full phase-wise plan and blueprint alignment.
