"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
} from "react";
import type {
  FavoriteTrack,
  PlaybackType,
  Track,
} from "@/types/audius";

export interface PlaybackTrack {
  id: string;
  title: string;
  artistName: string;
  artistHandle: string;
  artworkUrl: string | null;
  duration: number;
  durationLabel: string;
  streamUrl: string;
  playbackType: PlaybackType;
  source: "audius" | "itunes";
  externalUrl: string | null;
}

interface PlaybackContextValue {
  activeTrack: PlaybackTrack | null;
  currentTime: number;
  duration: number;
  error: string | null;
  isLoading: boolean;
  isPlaying: boolean;
  pause: () => void;
  resume: () => Promise<void>;
  seek: (nextTime: number) => void;
  toggleTrack: (track: Track | FavoriteTrack) => Promise<void>;
  isTrackActive: (trackId: string) => boolean;
  isTrackPlaying: (trackId: string) => boolean;
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null);

export function PlaybackProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeTrack, setActiveTrack] = useState<PlaybackTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  async function toggleTrack(trackInput: Track | FavoriteTrack) {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const track = normalizePlaybackTrack(trackInput);

    if (!track.streamUrl) {
      setActiveTrack(track);
      setError("Для цього треку немає доступного аудіо-потоку.");
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }

    setError(null);

    if (activeTrack?.id === track.id) {
      if (audio.paused) {
        try {
          setIsLoading(true);
          await audio.play();
        } catch {
          setError("Не вдалося відновити відтворення.");
          setIsLoading(false);
        }
      } else {
        audio.pause();
      }

      return;
    }

    setActiveTrack(track);
    setCurrentTime(0);
    setDuration(track.duration);
    setIsLoading(true);

    audio.pause();
    audio.src = track.streamUrl;
    audio.currentTime = 0;
    audio.load();

    try {
      await audio.play();
    } catch {
      setError("Не вдалося запустити відтворення. Спробуйте ще раз.");
      setIsPlaying(false);
      setIsLoading(false);
    }
  }

  function pause() {
    audioRef.current?.pause();
  }

  async function resume() {
    const audio = audioRef.current;

    if (!audio || !activeTrack?.streamUrl) {
      return;
    }

    try {
      setIsLoading(true);
      await audio.play();
    } catch {
      setError("Не вдалося відновити відтворення.");
      setIsLoading(false);
    }
  }

  function seek(nextTime: number) {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  const value: PlaybackContextValue = {
    activeTrack,
    currentTime,
    duration,
    error,
    isLoading,
    isPlaying,
    pause,
    resume,
    seek,
    toggleTrack,
    isTrackActive: (trackId: string) => activeTrack?.id === trackId,
    isTrackPlaying: (trackId: string) =>
      activeTrack?.id === trackId && isPlaying,
  };

  return (
    <PlaybackContext.Provider value={value}>
      {children}
      <audio
        className="hidden"
        onEnded={() => {
          setIsPlaying(false);
          setIsLoading(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setError("Не вдалося відтворити цей трек.");
          setIsPlaying(false);
          setIsLoading(false);
        }}
        onLoadedMetadata={() => {
          const audio = audioRef.current;

          if (!audio) {
            return;
          }

          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(Math.floor(audio.duration));
          }

          setError(null);
        }}
        onPause={() => {
          setIsPlaying(false);
          setIsLoading(false);
        }}
        onPlaying={() => {
          setIsPlaying(true);
          setIsLoading(false);
          setError(null);
        }}
        onTimeUpdate={() => {
          const audio = audioRef.current;

          if (!audio) {
            return;
          }

          setCurrentTime(audio.currentTime);
        }}
        onWaiting={() => {
          setIsLoading(true);
        }}
        preload="metadata"
        ref={audioRef}
      />
    </PlaybackContext.Provider>
  );
}

export function usePlayback() {
  const context = useContext(PlaybackContext);

  if (!context) {
    throw new Error("usePlayback must be used within a PlaybackProvider");
  }

  return context;
}

function normalizePlaybackTrack(track: Track | FavoriteTrack): PlaybackTrack {
  if ("artist" in track) {
    return {
      id: track.id,
      title: track.title,
      artistName: track.artist.name,
      artistHandle: track.artist.handle,
      artworkUrl: track.artworkUrl,
      duration: track.duration,
      durationLabel: track.durationLabel,
      streamUrl: track.streamUrl,
      playbackType: track.playbackType,
      source: track.source,
      externalUrl: track.externalUrl,
    };
  }

  return {
    id: track.id,
    title: track.title,
    artistName: track.artistName,
    artistHandle: track.artistHandle,
    artworkUrl: track.artworkUrl,
    duration: track.duration,
    durationLabel: track.durationLabel,
    streamUrl: track.streamUrl,
    playbackType: track.playbackType,
    source: track.source,
    externalUrl: track.externalUrl,
  };
}
