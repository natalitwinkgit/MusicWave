import {
  formatDuration,
  formatRelativeDate,
} from "@/lib/format";
import { buildTrackStreamUrl } from "@/lib/audius/client";
import type {
  Artist,
  AudiusImageSource,
  AudiusPlaylistRaw,
  AudiusTrackRaw,
  AudiusUserRaw,
  GenreStat,
  PlaylistPreview,
  Track,
} from "@/types/audius";

const IMAGE_SIZE_PREFERENCE = [
  "2000x",
  "1000x1000",
  "1000x",
  "640x",
  "480x480",
  "480x",
  "150x150",
  "150x",
] as const;

export function normalizeArtist(rawUser: AudiusUserRaw | null | undefined): Artist {
  const id = coerceId(rawUser?.id) ?? "unknown-artist";
  const handle = cleanText(rawUser?.handle, "unknown-artist");
  const name = cleanText(rawUser?.name, handle);

  return {
    id,
    name,
    handle,
    bio: cleanText(
      rawUser?.bio,
      "Артист ще не додав біографію, але вже звучить гучно на Audius.",
    ),
    location: optionalText(rawUser?.location),
    website: optionalText(rawUser?.website),
    avatarUrl: pickImage(rawUser?.profile_picture, rawUser?.profile_picture_sizes),
    coverUrl: pickImage(rawUser?.cover_photo, rawUser?.cover_photo_sizes),
    followerCount: coerceNumber(rawUser?.follower_count),
    followeeCount: coerceNumber(rawUser?.followee_count),
    trackCount: coerceNumber(rawUser?.track_count),
    albumCount: coerceNumber(rawUser?.album_count),
    supportingCount: coerceNumber(rawUser?.supporting_count),
    isVerified: Boolean(rawUser?.is_verified),
    source: "audius",
    externalUrl: null,
  };
}

export function normalizeTrack(rawTrack: AudiusTrackRaw | null | undefined): Track {
  const artist = normalizeArtist(rawTrack?.user);
  const id =
    coerceId(rawTrack?.id) ?? coerceId(rawTrack?.track_id) ?? "unknown-track";
  const duration = Math.max(0, coerceNumber(rawTrack?.duration));
  const releaseDate = optionalText(rawTrack?.release_date) ?? optionalText(rawTrack?.created_at);

  return {
    id,
    legacyId: numericOrNull(rawTrack?.track_id),
    title: cleanText(rawTrack?.title, "Untitled Track"),
    slug: cleanText(rawTrack?.slug, id),
    description: optionalText(rawTrack?.description),
    genre: cleanText(rawTrack?.genre, "Open Format"),
    mood: optionalText(rawTrack?.mood),
    tags: parseTags(rawTrack?.tags),
    duration,
    durationLabel: formatDuration(duration),
    playCount: coerceNumber(rawTrack?.play_count),
    favoriteCount: coerceNumber(rawTrack?.favorite_count),
    repostCount: coerceNumber(rawTrack?.repost_count),
    releaseDate,
    releaseLabel: formatRelativeDate(releaseDate),
    artworkUrl:
      pickImage(rawTrack?.artwork, rawTrack?.cover_art, rawTrack?.cover_art_sizes) ??
      artist.coverUrl ??
      artist.avatarUrl,
    streamUrl: buildTrackStreamUrl(id),
    playbackType: "stream",
    source: "audius",
    externalUrl: null,
    albumName: null,
    artist,
  };
}

export function normalizePlaylist(
  rawPlaylist: AudiusPlaylistRaw | null | undefined,
): PlaylistPreview {
  const owner = normalizeArtist(rawPlaylist?.user);

  return {
    id:
      coerceId(rawPlaylist?.id) ??
      coerceId(rawPlaylist?.playlist_id) ??
      "unknown-playlist",
    title: cleanText(rawPlaylist?.playlist_name, "Untitled Playlist"),
    description: optionalText(rawPlaylist?.description),
    genre: cleanText(rawPlaylist?.genre, "Mixed"),
    trackCount: coerceNumber(rawPlaylist?.track_count),
    playCount: coerceNumber(rawPlaylist?.total_play_count),
    favoriteCount: coerceNumber(rawPlaylist?.favorite_count),
    artworkUrl: pickImage(rawPlaylist?.artwork, rawPlaylist?.cover_art) ?? owner.coverUrl,
    owner,
  };
}

export function collectGenres(tracks: Track[], limit = 8): GenreStat[] {
  const counts = new Map<string, number>();

  tracks.forEach((track) => {
    const genre = cleanText(track.genre, "Open Format");
    counts.set(genre, (counts.get(genre) ?? 0) + 1);
  });

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name))
    .slice(0, limit);
}

function pickImage(...sources: AudiusImageSource[]): string | null {
  for (const source of sources) {
    if (!source) {
      continue;
    }

    if (typeof source === "string") {
      if (source.startsWith("http")) {
        return source;
      }

      continue;
    }

    for (const size of IMAGE_SIZE_PREFERENCE) {
      const candidate = source[size];

      if (typeof candidate === "string" && candidate.startsWith("http")) {
        return candidate;
      }
    }

    for (const candidate of Object.values(source)) {
      if (typeof candidate === "string" && candidate.startsWith("http")) {
        return candidate;
      }
    }
  }

  return null;
}

function parseTags(rawTags: string | null | undefined) {
  if (!rawTags) {
    return [];
  }

  return rawTags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 6);
}

function cleanText(value: unknown, fallback: string) {
  if (typeof value !== "string") {
    return fallback;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : fallback;
}

function optionalText(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}

function coerceNumber(value: unknown) {
  const parsedValue =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number(value)
        : Number.NaN;

  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function numericOrNull(value: unknown) {
  const parsedValue =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number(value)
        : Number.NaN;

  return Number.isFinite(parsedValue) ? parsedValue : null;
}

function coerceId(value: unknown) {
  if (typeof value === "string") {
    const normalized = value.trim();
    return normalized.length > 0 ? normalized : null;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return null;
}
