"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AccessibilityControls } from "@/components/accessibility/accessibility-controls";
import { NAV_LINKS } from "@/lib/constants";
import { useFavorites } from "@/components/providers/favorites-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { favoriteCount } = useFavorites();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          className="flex items-center gap-3 text-white transition hover:text-sky-200"
          href="/"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-300/20 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.3),_transparent_45%),linear-gradient(135deg,_rgba(76,29,149,0.95),_rgba(14,165,233,0.42))] shadow-[0_16px_40px_-18px_rgba(56,189,248,0.75)]">
            <WaveIcon />
          </div>
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">
              MusicWave
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              Audius discovery
            </p>
          </div>
        </Link>

        <nav aria-label="Основна навігація" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            const isFavorites = link.href === "/favorites";

            return (
              <Link
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
                href={link.href}
                key={link.href}
              >
                <span>{link.label}</span>
                {isFavorites && favoriteCount > 0 ? (
                  <span className="inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-sky-400/15 px-2 py-0.5 text-xs text-sky-100">
                    {favoriteCount}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <AccessibilityControls />
          <button
            aria-label={isMenuOpen ? "Закрити меню" : "Відкрити меню"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
            type="button"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
          <nav aria-label="Мобільна навігація" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              const isFavorites = link.href === "/favorites";

              return (
                <Link
                  className={`inline-flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                  href={link.href}
                  key={link.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  {isFavorites && favoriteCount > 0 ? (
                    <span className="rounded-full bg-sky-400/15 px-2 py-0.5 text-xs text-sky-100">
                      {favoriteCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function WaveIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 text-white"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M3 12c1.3 0 1.7-3 3-3s1.7 6 3 6 1.7-9 3-9 1.7 12 3 12 1.7-6 3-6 1.7 3 3 3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
