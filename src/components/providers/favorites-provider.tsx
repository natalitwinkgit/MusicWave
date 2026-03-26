"use client";

import {
  createContext,
  startTransition,
  useContext,
  useSyncExternalStore,
} from "react";
import {
  FAVORITES_STORAGE_KEY,
  FAVORITES_UPDATED_EVENT,
} from "@/lib/constants";
import {
  createFavoriteTrack,
  readFavoritesFromStorage,
  writeFavoritesToStorage,
} from "@/lib/favorites";
import type { FavoriteTrack, Track } from "@/types/audius";

interface FavoritesContextValue {
  favorites: FavoriteTrack[];
  favoriteCount: number;
  isReady: boolean;
  isFavorite: (trackId: string) => boolean;
  toggleFavorite: (track: Track | FavoriteTrack) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const EMPTY_FAVORITES: FavoriteTrack[] = [];

export function FavoritesProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const favorites = useSyncExternalStore(
    subscribeToFavorites,
    readFavoritesFromStorage,
    getServerFavoritesSnapshot,
  );

  const toggleFavorite = (track: Track | FavoriteTrack) => {
    startTransition(() => {
      const nextFavorites = favorites.some((favorite) => favorite.id === track.id)
        ? favorites.filter((favorite) => favorite.id !== track.id)
        : [toFavoriteTrack(track), ...favorites].sort((left, right) =>
            right.addedAt.localeCompare(left.addedAt),
          );

      writeFavoritesToStorage(nextFavorites);
    });
  };

  const value: FavoritesContextValue = {
    favorites,
    favoriteCount: favorites.length,
    isReady: true,
    isFavorite: (trackId: string) =>
      favorites.some((favorite) => favorite.id === trackId),
    toggleFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }

  return context;
}

function toFavoriteTrack(track: Track | FavoriteTrack): FavoriteTrack {
  if ("artist" in track) {
    return createFavoriteTrack(track);
  }

  return track;
}

function subscribeToFavorites(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleUpdate = (event: Event) => {
    if (
      event instanceof StorageEvent &&
      event.key &&
      event.key !== FAVORITES_STORAGE_KEY
    ) {
      return;
    }

    onStoreChange();
  };

  window.addEventListener("storage", handleUpdate);
  window.addEventListener(FAVORITES_UPDATED_EVENT, handleUpdate);

  return () => {
    window.removeEventListener("storage", handleUpdate);
    window.removeEventListener(FAVORITES_UPDATED_EVENT, handleUpdate);
  };
}

function getServerFavoritesSnapshot() {
  return EMPTY_FAVORITES;
}
