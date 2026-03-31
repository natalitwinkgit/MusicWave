"use client";

import Link from "next/link";
import { ArtworkFrame } from "@/components/ui/artwork-frame";
import { usePlayback } from "@/components/providers/playback-provider";
import { formatDuration, formatSourceBadge } from "@/lib/format";

export function GlobalPlaybackBar() {
  const {
    activeTrack,
    currentTime,
    duration,
    error,
    isLoading,
    isPlaying,
    pause,
    resume,
    seek,
  } = usePlayback();

  if (!activeTrack) {
    return null;
  }

  const totalDuration = duration > 0 ? duration : activeTrack.duration;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-6 lg:left-1/2 lg:max-w-4xl lg:-translate-x-1/2">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/92 p-4 shadow-[0_30px_120px_-40px_rgba(56,189,248,0.45)] backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <ArtworkFrame
              alt={`Обкладинка треку ${activeTrack.title}`}
              className="h-16 w-16 shrink-0"
              rounded="lg"
              src={activeTrack.artworkUrl}
            />
            <div className="min-w-0">
              <Link
                className="block truncate font-display text-lg font-semibold text-white transition hover:text-sky-200"
                href={`/track/${activeTrack.id}`}
              >
                {activeTrack.title}
              </Link>
              <Link
                className="mt-1 block truncate text-sm text-slate-300 transition hover:text-white"
                href={`/artist/${activeTrack.artistHandle}`}
              >
                {activeTrack.artistName}
              </Link>
              <p className="mt-1 text-xs text-sky-100/85">
                {formatSourceBadge(activeTrack.source, activeTrack.playbackType)}
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3 lg:max-w-xl">
            <div className="flex items-center gap-3">
              <button
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sky-300/30 bg-sky-400/10 text-white transition hover:bg-sky-400/20"
                onClick={() => void (isPlaying ? pause() : resume())}
                type="button"
              >
                {isLoading ? <LoaderIcon /> : isPlaying ? <PauseIcon /> : <PlayIcon />}
              </button>
              <div className="flex-1">
                <div className="relative h-2 rounded-full bg-white/10">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,_rgba(167,139,250,1),_rgba(56,189,248,1))]"
                    style={{
                      width: `${totalDuration > 0 ? (currentTime / totalDuration) * 100 : 0}%`,
                    }}
                  />
                </div>
                <input
                  aria-label="Змінити позицію відтворення"
                  className="mt-2 h-2 w-full cursor-pointer appearance-none bg-transparent accent-sky-300"
                  max={Math.max(totalDuration, 1)}
                  min={0}
                  onChange={(event) => seek(Number(event.target.value))}
                  step={1}
                  type="range"
                  value={currentTime}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{formatDuration(Math.floor(currentTime))}</span>
              <span>{formatDuration(totalDuration)}</span>
            </div>
          </div>
        </div>
        {error ? <p className="mt-3 text-sm text-rose-200">{error}</p> : null}
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 translate-x-0.5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 6.5v11l9-5.5-9-5.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 6.5h3v11H8zm5 0h3v11h-3z" />
    </svg>
  );
}

function LoaderIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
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
