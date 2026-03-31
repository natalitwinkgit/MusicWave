"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { FavoriteButton } from "@/components/ui/favorite-button";
import { formatDuration, formatSourceBadge } from "@/lib/format";
import type { Track } from "@/types/audius";

interface AudioPlayerProps {
  track: Track;
}

export function AudioPlayer({ track }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canPlay = Boolean(track.streamUrl);
  const downloadFileName = buildDownloadFileName(track.artist.name, track.title);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(track.duration);
  const [error, setError] = useState<string | null>(null);

  const syncProgress = useEffectEvent(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    setCurrentTime(audio.currentTime);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(Math.floor(audio.duration));
    }
  });

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const handleLoadedMetadata = () => {
      syncProgress();
      setError(null);
    };

    const handleTimeUpdate = () => {
      syncProgress();
    };

    const handlePlaying = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };

    const handlePause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setIsLoading(false);
      setCurrentTime(0);
    };

    const handleError = () => {
      setError("Не вдалося відтворити цей трек. Спробуйте пізніше.");
      setIsPlaying(false);
      setIsLoading(false);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [track.id]);

  async function togglePlayback() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (!canPlay) {
      setError("Для цього треку немає доступного аудіо-потоку.");
      return;
    }

    setError(null);

    if (audio.paused) {
      try {
        setIsLoading(true);
        await audio.play();
      } catch {
        setError("Браузер заблокував автостарт. Натисніть ще раз для відтворення.");
        setIsLoading(false);
      }
    } else {
      audio.pause();
    }
  }

  function handleSeek(nextValue: string) {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const parsedValue = Number(nextValue);
    audio.currentTime = parsedValue;
    setCurrentTime(parsedValue);
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_120px_-60px_rgba(96,165,250,0.55)]">
      <audio preload="metadata" ref={audioRef} src={track.streamUrl} />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80">
            Аудіоплеєр
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">
            {track.title}
          </h3>
          <p className="mt-1 text-sm text-slate-300">{track.artist.name}</p>
          <p className="mt-2 text-xs text-sky-100/85">
            {formatSourceBadge(track.source, track.playbackType)}
            {track.playbackType === "preview"
              ? " • доступне як коротке preview"
              : " • повний потік"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-sky-300/30 bg-sky-400/10 text-white transition hover:bg-sky-400/20 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!canPlay}
            onClick={togglePlayback}
            type="button"
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <FavoriteButton showLabel track={track} />
          {canPlay ? (
            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-sky-300/30 hover:bg-white/10 hover:text-white"
              download={downloadFileName}
              href={track.streamUrl}
              rel="noreferrer"
              target="_blank"
            >
              <DownloadIcon />
              <span>Завантажити</span>
            </a>
          ) : null}
        </div>
      </div>
      <div className="mt-6">
        <div className="relative h-2 rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,_rgba(167,139,250,1),_rgba(56,189,248,1))]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <input
          aria-label="Позиція відтворення"
          className="mt-2 h-2 w-full cursor-pointer appearance-none bg-transparent accent-sky-300"
          max={Math.max(duration, 1)}
          min={0}
          onChange={(event) => handleSeek(event.target.value)}
          step={1}
          type="range"
          value={currentTime}
        />
        <div className="mt-3 flex items-center justify-between text-sm text-slate-400">
          <span>{formatDuration(Math.floor(currentTime))}</span>
          <span>{formatDuration(duration)}</span>
        </div>
      </div>
      {isLoading ? (
        <p className="mt-4 text-sm text-sky-200/80">Буферизація потоку…</p>
      ) : null}
      {track.externalUrl ? (
        <a
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-200 transition hover:text-white"
          href={track.externalUrl}
          rel="noreferrer"
          target="_blank"
        >
          Відкрити джерело треку
        </a>
      ) : null}
      {error ? <p className="mt-4 text-sm text-rose-200">{error}</p> : null}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 translate-x-0.5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 6.5v11l9-5.5-9-5.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 6.5h3v11H8zm5 0h3v11h-3z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <path
        d="M12 4v10m0 0 4-4m-4 4-4-4M5 18h14"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function buildDownloadFileName(artistName: string, trackTitle: string) {
  const safeValue = `${artistName} - ${trackTitle}`
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return `${safeValue || "musicwave-track"}.mp3`;
}
