import Link from "next/link";
import { QuickPlayButton } from "@/components/audio/quick-play-button";
import { FavoriteButton } from "@/components/ui/favorite-button";
import { ArtworkFrame } from "@/components/ui/artwork-frame";
import {
  formatCompactNumber,
  formatSourceBadge,
  truncateText,
} from "@/lib/format";
import type { Track } from "@/types/audius";

interface TrackCardProps {
  track: Track;
  accent?: "violet" | "sky";
}

export function TrackCard({ track, accent = "violet" }: TrackCardProps) {
  const accentClass =
    accent === "sky"
      ? "from-sky-500/25 via-cyan-400/10 to-blue-500/20"
      : "from-fuchsia-500/25 via-violet-500/10 to-sky-500/20";

  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/65 shadow-[0_28px_100px_-55px_rgba(59,130,246,0.55)] transition duration-300 hover:-translate-y-1 hover:border-sky-300/25 hover:bg-slate-950/80">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentClass} opacity-0 transition duration-300 group-hover:opacity-100`}
      />
      <div className="relative space-y-5 p-5">
        <Link className="block" href={`/track/${track.id}`}>
          <ArtworkFrame
            alt={`Обкладинка треку ${track.title}`}
            className="aspect-square transition duration-300 group-hover:scale-[1.02]"
            src={track.artworkUrl}
          />
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 uppercase tracking-[0.2em] text-slate-200">
                {track.genre}
              </span>
              <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-2.5 py-1 text-sky-100">
                {formatSourceBadge(track.source, track.playbackType)}
              </span>
              <span>{track.durationLabel}</span>
            </div>
            <div>
              <Link
                className="font-display text-xl font-semibold tracking-tight text-white transition hover:text-sky-200"
                href={`/track/${track.id}`}
              >
                {truncateText(track.title, 48)}
              </Link>
              <p className="mt-1 text-sm text-slate-300">
                <Link
                  className="transition hover:text-white"
                  href={`/artist/${track.artist.handle}`}
                >
                  {track.artist.name}
                </Link>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <QuickPlayButton track={track} />
            <FavoriteButton track={track} />
          </div>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>{track.releaseLabel}</span>
          <span>
            {track.source === "audius"
              ? `${formatCompactNumber(track.playCount)} прослуховувань`
              : "Доступне preview"}
          </span>
        </div>
      </div>
    </article>
  );
}
