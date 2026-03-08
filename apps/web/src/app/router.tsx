import { createBrowserRouter, NavLink, Link, Outlet } from "react-router-dom";

import { HomePage } from "../pages/HomePage.js";
import { ShopDetailPage } from "../pages/ShopDetailPage.js";
import { ShopListPage } from "../pages/ShopListPage.js";
import { SubmitReportPage } from "../pages/SubmitReportPage.js";

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-full px-4 py-2 text-sm font-semibold transition",
    isActive ? "bg-[var(--ink)] text-white" : "text-[var(--muted)] hover:bg-white/70 hover:text-[var(--ink)]",
  ].join(" ");

const RootLayout = () => (
  <div className="relative min-h-screen overflow-hidden bg-[var(--surface)] text-[var(--ink)]">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(254,215,170,0.55),_transparent_32%),radial-gradient(circle_at_right,_rgba(110,231,183,0.22),_transparent_28%),linear-gradient(180deg,_rgba(255,255,255,0.6),_transparent_40%)]" />
    <header className="relative border-b border-[var(--border)] bg-white/75 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent)] text-lg font-black text-[var(--ink)] shadow-[0_12px_30px_rgba(245,158,11,0.22)]">
            J
          </div>
          <div>
            <p className="font-display text-xl tracking-tight">JavaFi</p>
            <p className="text-sm text-[var(--muted)]">Coffee shop WiFi, mapped by workers.</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 rounded-full bg-[var(--panel)] p-1">
          <NavLink to="/" className={navLinkClassName} end>
            Home
          </NavLink>
          <NavLink to="/shops" className={navLinkClassName}>
            Shop list
          </NavLink>
        </nav>
      </div>
    </header>

    <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Outlet />
    </main>
  </div>
);

const NotFoundPage = () => (
  <div className="rounded-[2rem] border border-[var(--border)] bg-white/80 p-10 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Not found</p>
    <h1 className="mt-3 font-display text-4xl">This route does not exist.</h1>
    <p className="mt-4 max-w-xl text-[var(--muted)]">
      Head back to the shop list and compare cafes with fresh speed data.
    </p>
    <Link
      to="/shops"
      className="mt-6 inline-flex rounded-full bg-[var(--ink)] px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5"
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
