export const APP_NAME = "MusicWave";
export const APP_DESCRIPTION =
  "MusicWave - музичний сайт для пошуку треків, відкриття артистів і прослуховування музики з Audius та iTunes.";
export const APP_KEYWORDS = [
  "MusicWave",
  "музичний сайт",
  "пошук музики",
  "слухати треки онлайн",
  "Audius",
  "iTunes preview",
  "артисти",
  "музичні добірки",
];
export const AUDIUS_APP_NAME = "MusicWave";
export const DEFAULT_REVALIDATE_SECONDS = 300;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const NAV_LINKS = [
  { href: "/", label: "Головна" },
  { href: "/search", label: "Пошук" },
  { href: "/favorites", label: "Улюблені" },
];

export const GENRE_GRADIENTS = [
  "from-fuchsia-500/25 via-violet-500/10 to-sky-500/25",
  "from-sky-500/25 via-cyan-400/10 to-indigo-500/25",
  "from-indigo-500/25 via-fuchsia-500/10 to-emerald-400/25",
  "from-cyan-500/25 via-blue-500/10 to-fuchsia-500/25",
  "from-violet-500/25 via-indigo-500/10 to-sky-500/25",
  "from-blue-500/25 via-cyan-400/10 to-emerald-400/25",
];

export const FAVORITES_STORAGE_KEY = "musicwave:favorites";
export const FAVORITES_UPDATED_EVENT = "musicwave:favorites-updated";
export const ACCESSIBILITY_STORAGE_KEY = "musicwave:accessibility";
