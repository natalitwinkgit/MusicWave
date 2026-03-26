import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/70">
            MusicWave
          </p>
          <h2 className="font-display text-2xl font-semibold text-white">
            Акуратний музичний простір для пошуку, прослуховування й збереження треків.
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            Побудовано на Next.js App Router, TypeScript, Tailwind CSS і публічному API Audius.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-white">Навігація</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
              {NAV_LINKS.map((link) => (
                <Link
                  className="transition hover:text-white"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Автор</p>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p>Generated for the MusicWave showcase.</p>
              <p>Design direction: neon dusk, minimal motion, responsive first.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
