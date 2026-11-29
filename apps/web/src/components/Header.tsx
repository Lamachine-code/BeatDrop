"use client";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { api, loginUrl, useMe } from "@/lib/api";

const NAV = [
  { href: "/", label: "Explore" },
  { href: "/studio", label: "Create" },
  { href: "/random", label: "Random" },
  { href: "/setup", label: "Setup" },
];

export function Header() {
  const { data } = useMe();
  const qc = useQueryClient();
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const user = data?.user;

  useEffect(() => setMenuOpen(false), [path]);

  const navLinks = (mobile = false) => NAV.map((n) => {
    const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
    return (
      <Link
        key={n.href}
        href={n.href}
        onClick={() => mobile && setMenuOpen(false)}
        aria-current={on ? "page" : undefined}
        className={`rounded-full px-3 py-2 text-sm ${on ? "bg-bg2 text-white" : "text-text1 hover:text-white"} ${mobile ? "block w-full" : ""}`}
      >
        {n.label}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-bg0/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 sm:gap-4 sm:px-5 lg:gap-6">
        <Link href="/" className="shrink-0 whitespace-nowrap font-display text-2xl tracking-wide text-white sm:text-3xl">
          <span className="text-accent">♪</span> BEATDROP
        </Link>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center gap-1 text-sm md:flex">
          {navLinks()}
        </nav>

        <div className="ml-auto flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          {user ? (
            <>
              {user.avatarUrl && /* eslint-disable-next-line @next/next/no-img-element */ <img src={user.avatarUrl} alt="" className="size-8 shrink-0 rounded-full" />}
              <span className="hidden max-w-36 truncate text-sm sm:block">{user.displayName}</span>
              <button
                className="btn btn-ghost px-3 py-2 text-xs sm:px-4 sm:text-sm"
                onClick={async () => {
                  await api("/auth/logout", { method: "POST" });
                  await qc.invalidateQueries({ queryKey: ["me"] });
                  setMenuOpen(false);
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <a href={loginUrl} className="btn btn-primary whitespace-nowrap px-3 py-2 text-xs sm:px-4 sm:text-sm">
              <span className="sm:hidden">Log in</span>
              <span className="hidden sm:inline">Log in with Twitch</span>
            </a>
          )}

          <button
            type="button"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-xl text-white md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {(
        <nav id="mobile-navigation" aria-label="Mobile navigation" className={`border-t border-white/5 bg-bg0 px-3 py-3 md:hidden ${menuOpen ? "block" : "hidden"}`}>
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks(true)}
          </div>
        </nav>
      )}
    </header>
  );
}
