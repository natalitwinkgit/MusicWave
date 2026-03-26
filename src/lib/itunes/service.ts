import { cache } from "react";
import { itunesFetchResults } from "@/lib/itunes/client";
import {
  formatDuration,
  formatRelativeDate,
  slugify,
} from "@/lib/format";
import type {
  Artist,
  ITunesArtistRaw,
  ITunesSongRaw,
  Track,
} from "@/types/audius";

const ITUNES_TRACK_PREFIX = "itunes-track-";
const ITUNES_ARTIST_PREFIX = "itunes-artist-";

export async function searchITunesTracks(
  query: string,
  limit = 10,
): Promise<Track[]> {
  const results = await itunesFetchResults<ITunesSongRaw>("search", {
    searchParams: {
      term: query,
      media: "music",
      entity: "song",
      limit,
      country: "US",
    },
    cache: "no-store",
  });

  return results
    .map(normalizeITunesTrack)
    .filter((track) => Boolean(track.streamUrl));
}

export async function searchITunesArtists(
  query: string,
  limit = 6,
): Promise<Artist[]> {
  const results = await itunesFetchResults<ITunesArtistRaw>("search", {
    searchParams: {
      term: query,
      media: "music",
      entity: "musicArtist",
      limit,
      country: "US",
    },
    cache: "no-store",
  });

  return results.map((artist) => normalizeITunesArtist(artist));
}

export const getITunesTrackById = cache(async (trackId: string): Promise<Track> => {
  const numericTrackId = parseITunesTrackId(trackId);

  if (!numericTrackId) {
    throw new Error("Invalid iTunes track id");
  }

  const results = await itunesFetchResults<ITunesSongRaw>("lookup", {
    searchParams: {
      id: numericTrackId,
      country: "US",
    },
    cache: "no-store",
  });

  const track = results.find(
    (item) => typeof item.trackId === "number" && item.trackId === numericTrackId,
  );

  if (!track) {
    throw new Error("iTunes track not found");
  }

  return normalizeITunesTrack(track);
});

export const getITunesArtistByHandle = cache(async (handle: string): Promise<Artist> => {
  const numericArtistId = parseITunesArtistHandle(handle);

  if (!numericArtistId) {
    throw new Error("Invalid iTunes artist handle");
  }

  const results = await itunesFetchResults<ITunesArtistRaw | ITunesSongRaw>(
    "lookup",
    {
      searchParams: {
        id: numericArtistId,
        entity: "song",
        limit: 10,
        country: "US",
      },
      cache: "no-store",
    },
  );

  const artistItem = results.find(
    (item): item is ITunesArtistRaw =>
      (item as ITunesArtistRaw).wrapperType === "artist",
  );
  const sampleTrack = results.find(
    (item): item is ITunesSongRaw =>
      (item as ITunesSongRaw).kind === "song",
  );

  if (!artistItem && !sampleTrack) {
    throw new Error("iTunes artist not found");
  }

  return normalizeITunesArtist(artistItem, sampleTrack);
});

export const getITunesArtistTracks = cache(
  async (artistId: string, limit = 10): Promise<Track[]> => {
    const numericArtistId = parseITunesArtistId(artistId);

    if (!numericArtistId) {
      throw new Error("Invalid iTunes artist id");
    }

    const results = await itunesFetchResults<ITunesArtistRaw | ITunesSongRaw>(
      "lookup",
      {
        searchParams: {
          id: numericArtistId,
          entity: "song",
          limit,
          country: "US",
        },
        cache: "no-store",
      },
    );

    return results
      .filter((item): item is ITunesSongRaw => (item as ITunesSongRaw).kind === "song")
      .map(normalizeITunesTrack)
      .filter((track) => Boolean(track.streamUrl));
  },
);

export function isITunesTrackId(value: string) {
  return value.startsWith(ITUNES_TRACK_PREFIX);
}

export function isITunesArtistId(value: string) {
  return value.startsWith(ITUNES_ARTIST_PREFIX);
}

export function isITunesArtistHandle(value: string) {
  return value.startsWith(ITUNES_ARTIST_PREFIX);
}

export function buildITunesTrackId(trackId: number) {
  return `${ITUNES_TRACK_PREFIX}${trackId}`;
}

export function buildITunesArtistId(artistId: number) {
  return `${ITUNES_ARTIST_PREFIX}${artistId}`;
}

function buildITunesArtistHandle(artistId: number, artistName: string) {
  return `${ITUNES_ARTIST_PREFIX}${artistId}-${slugify(artistName)}`;
}

function parseITunesTrackId(trackId: string) {
  const value = trackId.replace(ITUNES_TRACK_PREFIX, "");
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseITunesArtistId(artistId: string) {
  const value = artistId.replace(ITUNES_ARTIST_PREFIX, "");
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseITunesArtistHandle(handle: string) {
  const value = handle.replace(ITUNES_ARTIST_PREFIX, "").split("-")[0];
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function normalizeITunesTrack(rawTrack: ITunesSongRaw): Track {
  const artistName = cleanText(rawTrack.artistName, "Unknown Artist");
  const artistId = typeof rawTrack.artistId === "number" ? rawTrack.artistId : 0;
  const duration = Math.max(0, Math.floor((rawTrack.trackTimeMillis ?? 0) / 1000));
  const releaseDate = optionalText(rawTrack.releaseDate);

  return {
    id: buildITunesTrackId(rawTrack.trackId ?? Date.now()),
    legacyId: rawTrack.trackId ?? null,
    title: cleanText(rawTrack.trackName, "Untitled Track"),
    slug: slugify(cleanText(rawTrack.trackName, "track")),
    description: rawTrack.collectionName
      ? `Трек із релізу "${rawTrack.collectionName}" у каталозі iTunes Preview.`
      : "Трек із каталогу iTunes Preview.",
    genre: cleanText(rawTrack.primaryGenreName, "Music"),
    mood: null,
    tags: [cleanText(rawTrack.primaryGenreName, "music")],
    duration,
    durationLabel: formatDuration(duration),
    playCount: 0,
    favoriteCount: 0,
    repostCount: 0,
    releaseDate,
    releaseLabel: formatRelativeDate(releaseDate),
    artworkUrl:
      optionalText(rawTrack.artworkUrl100) ??
      optionalText(rawTrack.artworkUrl60) ??
      optionalText(rawTrack.artworkUrl30),
    streamUrl: cleanText(rawTrack.previewUrl, ""),
    playbackType: "preview",
    source: "itunes",
    externalUrl:
      optionalText(rawTrack.trackViewUrl) ??
      optionalText(rawTrack.collectionViewUrl),
    albumName: optionalText(rawTrack.collectionName),
    artist: {
      id: buildITunesArtistId(artistId),
      name: artistName,
      handle: buildITunesArtistHandle(artistId, artistName),
      bio: "Артист доступний для швидкого прослуховування через iTunes Search API. На MusicWave для таких треків доступне 30-секундне preview.",
      location: null,
      website: optionalText(rawTrack.artistViewUrl),
      avatarUrl:
        optionalText(rawTrack.artworkUrl100) ??
        optionalText(rawTrack.artworkUrl60) ??
        optionalText(rawTrack.artworkUrl30),
      coverUrl:
        optionalText(rawTrack.artworkUrl100) ??
        optionalText(rawTrack.artworkUrl60) ??
        optionalText(rawTrack.artworkUrl30),
      followerCount: 0,
      followeeCount: 0,
      trackCount: 0,
      albumCount: 0,
      supportingCount: 0,
      isVerified: false,
      source: "itunes",
      externalUrl: optionalText(rawTrack.artistViewUrl),
    },
  };
}

function normalizeITunesArtist(
  rawArtist: ITunesArtistRaw | null | undefined,
  sampleTrack?: ITunesSongRaw,
): Artist {
  const artistName = cleanText(
    rawArtist?.artistName ?? sampleTrack?.artistName,
    "Unknown Artist",
  );
  const artistId =
    rawArtist?.artistId ??
    sampleTrack?.artistId ??
    0;
  const artwork =
    optionalText(sampleTrack?.artworkUrl100) ??
    optionalText(sampleTrack?.artworkUrl60) ??
    optionalText(sampleTrack?.artworkUrl30);

  return {
    id: buildITunesArtistId(artistId),
    name: artistName,
    handle: buildITunesArtistHandle(artistId, artistName),
    bio: sampleTrack?.collectionName
      ? `Артист із каталогу iTunes. Останній знайдений реліз у відповіді: "${sampleTrack.collectionName}".`
      : "Артист із каталогу iTunes. На MusicWave доступні 30-секундні preview його треків.",
    location: null,
    website:
      optionalText(rawArtist?.artistLinkUrl) ??
      optionalText(sampleTrack?.artistViewUrl),
    avatarUrl: artwork,
    coverUrl: artwork,
    followerCount: 0,
    followeeCount: 0,
    trackCount: 0,
    albumCount: 0,
    supportingCount: 0,
    isVerified: false,
    source: "itunes",
    externalUrl:
      optionalText(rawArtist?.artistLinkUrl) ??
      optionalText(sampleTrack?.artistViewUrl),
  };
}

function cleanText(value: string | null | undefined, fallback: string) {
  if (!value) {
    return fallback;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : fallback;
}

function optionalText(value: string | null | undefined) {
  if (!value) {
    return null;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}
