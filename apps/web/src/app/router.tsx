import { createBrowserRouter, NavLink, Link, Outlet } from "react-router-dom";

import { HomePage } from "../pages/HomePage.js";
import { ShopDetailPage } from "../pages/ShopDetailPage.js";
import { ShopListPage } from "../pages/ShopListPage.js";
import { SubmitReportPage } from "../pages/SubmitReportPage.js";

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-full px-4 py-2 text-sm font-semibold transition",
    isActive
      ? "bg-[var(--accent)] text-white"
      : "text-[var(--muted)] hover:bg-white/60 hover:text-[var(--ink)]",
  ].join(" ");

const RootLayout = () => (
  <div className="relative min-h-screen overflow-hidden bg-[var(--surface)] text-[var(--ink)]">
    <header className="relative border-b border-[var(--border)] bg-[rgba(238,243,247,0.82)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(88,112,138,0.18)] text-sm font-black text-[var(--ink)] shadow-[0_6px_18px_rgba(29,39,51,0.08)]">
            J
          </div>
          <div>
            <p className="font-display text-xl tracking-tight">JavaFi</p>
            <p className="text-sm text-[var(--muted)]">Coffee shop WiFi, mapped by workers.</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/50 p-1">
          <NavLink to="/" className={navLinkClassName} end>
            Home
          </NavLink>
          <NavLink to="/shops" className={navLinkClassName}>
            Shop list
          </NavLink>
        </nav>
      </div>
    </header>

    <main className="relative mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Outlet />
    </main>
  </div>
);

const NotFoundPage = () => (
  <div className="rounded-[2rem] border border-[var(--border)] bg-white/72 p-10 shadow-[0_12px_34px_rgba(29,39,51,0.06)]">
    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Not found</p>
    <h1 className="mt-3 font-display text-4xl">This route does not exist.</h1>
    <p className="mt-4 max-w-xl text-[var(--muted)]">
      Head back to the shop list and compare cafes with fresh speed data.
    </p>
    <Link
      to="/shops"
      className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--ink)]"
    >
      Browse shops
    </Link>
  </div>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "shops", element: <ShopListPage /> },
      { path: "shops/:slug", element: <ShopDetailPage /> },
      { path: "shops/:slug/report", element: <SubmitReportPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
