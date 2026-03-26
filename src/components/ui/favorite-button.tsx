"use client";

import { useFavorites } from "@/components/providers/favorites-provider";
import type { FavoriteTrack, Track } from "@/types/audius";

interface FavoriteButtonProps {
  track: Track | FavoriteTrack;
  className?: string;
  showLabel?: boolean;
}

export function FavoriteButton({
  track,
  className = "",
  showLabel = false,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, isReady } = useFavorites();
  const active = isFavorite(track.id);

  return (
    <button
      aria-label={active ? "Прибрати з улюблених" : "Додати в улюблені"}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition ${
        active
          ? "border-fuchsia-400/40 bg-fuchsia-400/15 text-fuchsia-100"
          : "border-white/10 bg-white/5 text-slate-200 hover:border-sky-300/30 hover:bg-sky-400/10 hover:text-white"
      } ${className}`}
      disabled={!isReady}
      onClick={() => toggleFavorite(track)}
      type="button"
    >
      <HeartIcon active={active} />
      {showLabel ? (
        <span>{active ? "В улюблених" : "Улюблене"}</span>
      ) : null}
    </button>
  );
}

function HeartIcon({ active }: { active: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill={active ? "currentColor" : "none"}
      viewBox="0 0 24 24"
    >
      <path
        d="M12 20.8 4.8 13.9A4.8 4.8 0 0 1 11.6 7l.4.4.4-.4a4.8 4.8 0 1 1 6.8 6.9L12 20.8Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
