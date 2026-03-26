import { cache } from "react";
import { audiusFetch } from "@/lib/audius/client";
import {
  collectGenres,
  normalizeArtist,
  normalizePlaylist,
  normalizeTrack,
} from "@/lib/audius/normalizers";
import {
  getITunesArtistByHandle,
  getITunesArtistTracks,
  getITunesTrackById,
  isITunesArtistHandle,
  isITunesArtistId,
  isITunesTrackId,
  searchITunesArtists,
  searchITunesTracks,
} from "@/lib/itunes/service";
import type {
  Artist,
  AudiusPlaylistRaw,
  AudiusTrackRaw,
  AudiusUserRaw,
  HomePageData,
  PlaylistPreview,
  SearchResults,
  Track,
} from "@/types/audius";

export async function getHomePageData(): Promise<HomePageData> {
  const [trendingTracks, recentTracks, featuredArtists] = await Promise.all([
    getTrendingTracks(6),
    getRecentTracks(6),
    getFeaturedArtists(6),
  ]);

  return {
    trendingTracks,
    recentTracks,
    featuredArtists,
    genres: collectGenres([...trendingTracks, ...recentTracks]),
  };
}

export async function getTrendingTracks(limit = 8): Promise<Track[]> {
  const data = await audiusFetch<AudiusTrackRaw[]>("tracks/trending", {
    searchParams: { limit },
  });

  return data.map(normalizeTrack);
}

export async function getRecentTracks(limit = 8): Promise<Track[]> {
  const data = await audiusFetch<AudiusTrackRaw[]>("tracks/search", {
    searchParams: {
      query: "",
      sort_method: "recent",
      limit,
    },
  });

  return data.map(normalizeTrack);
}

export async function getFeaturedArtists(limit = 8): Promise<Artist[]> {
  const data = await audiusFetch<AudiusUserRaw[]>("users/search", {
    searchParams: {
      query: "",
      sort_method: "popular",
      limit,
    },
  });

  return data.map(normalizeArtist);
}

export async function searchLibrary(
  query: string,
  limit = 10,
): Promise<SearchResults> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return { tracks: [], artists: [] };
  }

  const [audiusTracks, audiusArtists, itunesTracks, itunesArtists] =
    await Promise.all([
      searchTracks(trimmedQuery, limit),
      searchArtists(trimmedQuery, Math.max(6, Math.floor(limit / 2))),
      searchITunesTracks(trimmedQuery, limit),
      searchITunesArtists(trimmedQuery, Math.max(4, Math.floor(limit / 2))),
    ]);

  const tracks = dedupeTracks([...itunesTracks, ...audiusTracks]).slice(0, limit * 2);
  const artists = dedupeArtists([...audiusArtists, ...itunesArtists]).slice(
    0,
    Math.max(6, limit),
  );

  return { tracks, artists };
}

function dedupeTracks(tracks: Track[]) {
  const seen = new Set<string>();
  const normalizedSeen = new Set<string>();

  return tracks.filter((track) => {
    const key = `${track.source}:${track.id}`;
    const normalizedKey = `${track.title.toLowerCase()}::${track.artist.name.toLowerCase()}`;

    if (seen.has(key) || normalizedSeen.has(normalizedKey)) {
      return false;
    }

    seen.add(key);
    normalizedSeen.add(normalizedKey);
    return true;
  });
}

function dedupeArtists(artists: Artist[]) {
  const seen = new Set<string>();

  return artists.filter((artist) => {
    const key = `${artist.source}:${artist.handle.toLowerCase()}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

export async function searchTracks(query: string, limit = 10): Promise<Track[]> {
  const data = await audiusFetch<AudiusTrackRaw[]>("tracks/search", {
    searchParams: {
      query,
      limit,
      sort_method: "relevant",
    },
    cache: "no-store",
  });

  return data.map(normalizeTrack);
}

export async function searchArtists(
  query: string,
  limit = 6,
): Promise<Artist[]> {
  const data = await audiusFetch<AudiusUserRaw[]>("users/search", {
    searchParams: {
      query,
      limit,
      sort_method: "popular",
    },
    cache: "no-store",
  });

  return data.map(normalizeArtist);
}

export const getArtistByHandle = cache(async (handle: string): Promise<Artist> => {
  if (isITunesArtistHandle(handle)) {
    return getITunesArtistByHandle(handle);
  }

  const data = await audiusFetch<AudiusUserRaw>(`users/handle/${handle}`);
  return normalizeArtist(data);
});

export const getArtistTracks = cache(
  async (artistId: string, limit = 10): Promise<Track[]> => {
    if (isITunesArtistId(artistId)) {
      return getITunesArtistTracks(artistId, limit);
    }

    const data = await audiusFetch<AudiusTrackRaw[]>(`users/${artistId}/tracks`, {
      searchParams: { limit },
    });

    return data.map(normalizeTrack);
  },
);

export const getTrackById = cache(async (trackId: string): Promise<Track> => {
  if (isITunesTrackId(trackId)) {
    return getITunesTrackById(trackId);
  }

  const data = await audiusFetch<AudiusTrackRaw>(`tracks/${trackId}`);
  return normalizeTrack(data);
});

export async function getMoreFromArtist(
  artistId: string,
  currentTrackId: string,
  limit = 4,
) {
  const tracks = await getArtistTracks(artistId, limit + 1);
  return tracks.filter((track) => track.id !== currentTrackId).slice(0, limit);
}

export async function getTrendingPlaylists(limit = 6): Promise<PlaylistPreview[]> {
  const data = await audiusFetch<AudiusPlaylistRaw[]>("playlists/trending", {
    searchParams: { limit },
  });

  return data.map(normalizePlaylist);
}
