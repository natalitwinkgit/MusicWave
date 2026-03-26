"use client";

import { usePlayback } from "@/components/providers/playback-provider";
import type { FavoriteTrack, Track } from "@/types/audius";

interface QuickPlayButtonProps {
  track: Track | FavoriteTrack;
  className?: string;
  showLabel?: boolean;
}

export function QuickPlayButton({
  track,
  className = "",
  showLabel = false,
}: QuickPlayButtonProps) {
  const { isLoading, isTrackActive, isTrackPlaying, toggleTrack } = usePlayback();
  const isActive = isTrackActive(track.id);
  const isPlaying = isTrackPlaying(track.id);
  const canPlay = Boolean(track.streamUrl);

  return (
    <button
      aria-label={isPlaying ? "Пауза" : "Відтворити"}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition ${
        isActive
          ? "border-sky-300/40 bg-sky-400/15 text-white"
          : "border-white/10 bg-white/5 text-slate-200 hover:border-sky-300/30 hover:bg-sky-400/10 hover:text-white"
      } disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      disabled={!canPlay}
      onClick={() => void toggleTrack(track)}
      type="button"
    >
      {isLoading && isActive ? <LoaderIcon /> : isPlaying ? <PauseIcon /> : <PlayIcon />}
      {showLabel ? (
        <span>{isPlaying ? "Пауза" : "Play"}</span>
      ) : null}
    </button>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 translate-x-0.5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 6.5v11l9-5.5-9-5.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 6.5h3v11H8zm5 0h3v11h-3z" />
    </svg>
  );
}

function LoaderIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}
