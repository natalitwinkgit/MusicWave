export type AudiusImageSource =
  | string
  | {
      [size: string]: string | string[] | undefined;
      mirrors?: string[];
    }
  | null
  | undefined;

export type MusicSource = "audius" | "itunes";
export type PlaybackType = "stream" | "preview";

export interface AudiusUserRaw {
  id?: string | number | null;
  name?: string | null;
  handle?: string | null;
  bio?: string | null;
  location?: string | null;
  website?: string | null;
  is_verified?: boolean | null;
  follower_count?: number | string | null;
  followee_count?: number | string | null;
  track_count?: number | string | null;
  album_count?: number | string | null;
  supporting_count?: number | string | null;
  profile_picture?: AudiusImageSource;
  profile_picture_sizes?: AudiusImageSource;
  cover_photo?: AudiusImageSource;
  cover_photo_sizes?: AudiusImageSource;
}

export interface AudiusTrackRaw {
  id?: string | number | null;
  track_id?: string | number | null;
  title?: string | null;
  slug?: string | null;
  description?: string | null;
  genre?: string | null;
  mood?: string | null;
  tags?: string | null;
  duration?: number | string | null;
  play_count?: number | string | null;
  favorite_count?: number | string | null;
  repost_count?: number | string | null;
  release_date?: string | null;
  created_at?: string | null;
  artwork?: AudiusImageSource;
  cover_art?: AudiusImageSource;
  cover_art_sizes?: AudiusImageSource;
  user?: AudiusUserRaw | null;
}

export interface AudiusPlaylistRaw {
  id?: string | number | null;
  playlist_id?: string | number | null;
  playlist_name?: string | null;
  description?: string | null;
  genre?: string | null;
  repost_count?: number | string | null;
  favorite_count?: number | string | null;
  total_play_count?: number | string | null;
  track_count?: number | string | null;
  artwork?: AudiusImageSource;
  cover_art?: AudiusImageSource;
  user?: AudiusUserRaw | null;
}

export interface ITunesSongRaw {
  wrapperType?: string | null;
  kind?: string | null;
  artistId?: number | null;
  collectionId?: number | null;
  trackId?: number | null;
  artistName?: string | null;
  collectionName?: string | null;
  trackName?: string | null;
  artistViewUrl?: string | null;
  collectionViewUrl?: string | null;
  trackViewUrl?: string | null;
  previewUrl?: string | null;
  artworkUrl30?: string | null;
  artworkUrl60?: string | null;
  artworkUrl100?: string | null;
  releaseDate?: string | null;
  primaryGenreName?: string | null;
  trackTimeMillis?: number | null;
  isStreamable?: boolean | null;
}

export interface ITunesArtistRaw {
  wrapperType?: string | null;
  artistType?: string | null;
  artistName?: string | null;
  artistLinkUrl?: string | null;
  artistId?: number | null;
  primaryGenreName?: string | null;
}

export interface Artist {
  id: string;
  name: string;
  handle: string;
  bio: string;
  location: string | null;
  website: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  followerCount: number;
  followeeCount: number;
  trackCount: number;
  albumCount: number;
  supportingCount: number;
  isVerified: boolean;
  source: MusicSource;
  externalUrl: string | null;
}

export interface Track {
  id: string;
  legacyId: number | null;
  title: string;
  slug: string;
  description: string | null;
  genre: string;
  mood: string | null;
  tags: string[];
  duration: number;
  durationLabel: string;
  playCount: number;
  favoriteCount: number;
  repostCount: number;
  releaseDate: string | null;
  releaseLabel: string;
  artworkUrl: string | null;
  streamUrl: string;
  playbackType: PlaybackType;
  source: MusicSource;
  externalUrl: string | null;
  albumName: string | null;
  artist: Artist;
}

export interface PlaylistPreview {
  id: string;
  title: string;
  description: string | null;
  genre: string;
  trackCount: number;
  playCount: number;
  favoriteCount: number;
  artworkUrl: string | null;
  owner: Artist;
}

export interface GenreStat {
  name: string;
  count: number;
}

export interface HomePageData {
  trendingTracks: Track[];
  recentTracks: Track[];
  featuredArtists: Artist[];
  genres: GenreStat[];
}

export interface SearchResults {
  tracks: Track[];
  artists: Artist[];
}

export interface FavoriteTrack {
  id: string;
  title: string;
  artistName: string;
  artistHandle: string;
  artworkUrl: string | null;
  duration: number;
  durationLabel: string;
  genre: string;
  streamUrl: string;
  playbackType: PlaybackType;
  source: MusicSource;
  externalUrl: string | null;
  addedAt: string;
}
