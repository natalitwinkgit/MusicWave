import Link from "next/link";
import { QuickPlayButton } from "@/components/audio/quick-play-button";
import { FavoriteButton } from "@/components/ui/favorite-button";
import {
  formatCompactNumber,
  formatSourceBadge,
  truncateText,
} from "@/lib/format";
import type { Track } from "@/types/audius";

interface TrackListItemProps {
  track: Track;
  index?: number;
}

export function TrackListItem({ track, index }: TrackListItemProps) {
  return (
    <article className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 transition hover:border-sky-300/25 hover:bg-white/10 sm:grid-cols-[auto_1fr_auto_auto] sm:items-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-950 text-sm font-semibold text-slate-200">
        {typeof index === "number" ? String(index + 1).padStart(2, "0") : "♪"}
      </div>
      <div className="min-w-0">
        <Link
          className="block truncate font-display text-lg font-semibold text-white transition hover:text-sky-200"
          href={`/track/${track.id}`}
        >
          {truncateText(track.title, 80)}
        </Link>
        <p className="mt-1 text-sm text-slate-300">
          <Link
            className="transition hover:text-white"
            href={`/artist/${track.artist.handle}`}
          >
            {track.artist.name}
          </Link>
        </p>
        <p className="mt-2 text-xs text-sky-100/85">
          {formatSourceBadge(track.source, track.playbackType)}
        </p>
      </div>
      <div className="text-sm text-slate-400">
        {track.source === "audius"
          ? `${formatCompactNumber(track.playCount)} стрімів`
          : "Preview"}
      </div>
      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span className="text-sm text-slate-300">{track.durationLabel}</span>
        <QuickPlayButton track={track} />
        <FavoriteButton track={track} />
      </div>
    </article>
  );
}
