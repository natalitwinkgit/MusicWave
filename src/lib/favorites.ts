import type { FavoriteTrack, Track } from "@/types/audius";
import {
  FAVORITES_STORAGE_KEY,
  FAVORITES_UPDATED_EVENT,
} from "@/lib/constants";

const EMPTY_FAVORITES: FavoriteTrack[] = [];
let cachedFavoritesRawValue: string | null | undefined;
let cachedFavoritesSnapshot: FavoriteTrack[] = EMPTY_FAVORITES;

export function createFavoriteTrack(track: Track): FavoriteTrack {
  return {
    id: track.id,
    title: track.title,
    artistName: track.artist.name,
    artistHandle: track.artist.handle,
    artworkUrl: track.artworkUrl,
    duration: track.duration,
    durationLabel: track.durationLabel,
    genre: track.genre,
    streamUrl: track.streamUrl,
    playbackType: track.playbackType,
    source: track.source,
    externalUrl: track.externalUrl,
    addedAt: new Date().toISOString(),
  };
}

export function readFavoritesFromStorage(): FavoriteTrack[] {
  if (typeof window === "undefined") {
    return EMPTY_FAVORITES;
  }

  try {
    const rawValue = window.localStorage.getItem(FAVORITES_STORAGE_KEY);

    if (rawValue === cachedFavoritesRawValue) {
      return cachedFavoritesSnapshot;
    }

    const nextSnapshot = parseFavoritesSnapshot(rawValue);
    cachedFavoritesRawValue = rawValue;
    cachedFavoritesSnapshot = nextSnapshot;

    return cachedFavoritesSnapshot;
  } catch {
    return cachedFavoritesSnapshot;
  }
}

export function writeFavoritesToStorage(favorites: FavoriteTrack[]) {
  if (typeof window === "undefined") {
    return;
  }

  const serializedFavorites = JSON.stringify(favorites);

  window.localStorage.setItem(FAVORITES_STORAGE_KEY, serializedFavorites);
  cachedFavoritesRawValue = serializedFavorites;
  cachedFavoritesSnapshot = favorites;
  window.dispatchEvent(new Event(FAVORITES_UPDATED_EVENT));
}

function parseFavoritesSnapshot(rawValue: string | null) {
  if (!rawValue) {
    return EMPTY_FAVORITES;
  }

  const parsedValue = JSON.parse(rawValue) as unknown;

  if (!Array.isArray(parsedValue)) {
    return EMPTY_FAVORITES;
  }

  return parsedValue
    .map(normalizeFavoriteTrack)
    .filter((value): value is FavoriteTrack => value !== null);
}

function normalizeFavoriteTrack(value: unknown): FavoriteTrack | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const candidate = value as Partial<FavoriteTrack>;

  if (typeof candidate.id !== "string" || typeof candidate.title !== "string") {
    return null;
  }

  return {
    id: candidate.id,
    title: candidate.title,
    artistName:
      typeof candidate.artistName === "string"
        ? candidate.artistName
        : "Unknown Artist",
    artistHandle:
      typeof candidate.artistHandle === "string"
        ? candidate.artistHandle
        : "unknown-artist",
    artworkUrl:
      typeof candidate.artworkUrl === "string" ? candidate.artworkUrl : null,
    duration:
      typeof candidate.duration === "number" && Number.isFinite(candidate.duration)
        ? candidate.duration
        : 0,
    durationLabel:
      typeof candidate.durationLabel === "string"
        ? candidate.durationLabel
        : "0:00",
    genre: typeof candidate.genre === "string" ? candidate.genre : "Open Format",
    streamUrl:
      typeof candidate.streamUrl === "string" ? candidate.streamUrl : "",
    playbackType:
      candidate.playbackType === "preview" ? "preview" : "stream",
    source: candidate.source === "itunes" ? "itunes" : "audius",
    externalUrl:
      typeof candidate.externalUrl === "string" ? candidate.externalUrl : null,
    addedAt:
      typeof candidate.addedAt === "string"
        ? candidate.addedAt
        : new Date().toISOString(),
  };
}
