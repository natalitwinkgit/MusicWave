# MusicWave

MusicWave is a modern music discovery website built with Next.js App Router, TypeScript and Tailwind CSS. It uses the public Audius API for trending content and artist discovery, plus the iTunes Search API for searchable song previews and reliable listening samples.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- React 19
- Audius public API
- iTunes Search API

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Optional env vars

Create a `.env.local` file if you want to override defaults:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_AUDIUS_API_KEY=
AUDIUS_API_KEY=
```

The app works without an API key, but adding one can help with higher rate limits on Audius.

## Project structure

```text
src/
  app/
    api/search/route.ts        Search endpoint with debounce-friendly JSON response
    artist/[handle]/page.tsx   Artist details page
    favorites/page.tsx         Favorites page backed by localStorage
    search/page.tsx            Search page UI
    track/[id]/page.tsx        Track page with custom audio player
    layout.tsx                 Global layout, metadata, fonts and shell
    page.tsx                   Homepage sections
  components/
    artists/                   Artist UI cards
    audio/                     Custom audio player
    favorites/                 Favorites page client shell
    layout/                    Header and footer
    providers/                 Favorites provider
    search/                    Search client shell with debounce
    tracks/                    Track cards and list items
    ui/                        Reusable UI building blocks
  lib/
    audius/                    API client, normalizers and service layer
    constants.ts               App constants
    favorites.ts               localStorage helpers
    format.ts                  Formatting helpers
  types/
    audius.ts                  Raw API and normalized app types
public/
  og-cover.svg                Open Graph artwork
```

## Core ideas

- Server components fetch home, artist and track data directly from Audius and iTunes depending on the route.
- A client search shell calls `/api/search` with debounce and merges Audius with iTunes results.
- Favorites are stored in `localStorage` and synchronized through `useSyncExternalStore`.
- The API layer normalizes unstable Audius fields and iTunes preview payloads before UI components consume them.
- The audio player can play both full Audius streams and iTunes preview URLs.

## Audius usage

The app uses these endpoints:

- `GET /v1/tracks/trending`
- `GET /v1/tracks/search`
- `GET /v1/users/search`
- `GET /v1/users/handle/:handle`
- `GET /v1/users/:id/tracks`
- `GET /v1/tracks/:track_id`
- `GET /v1/tracks/:track_id/stream`
- `GET /v1/playlists/trending` as an example service function
- `GET https://itunes.apple.com/search?term=...&media=music&entity=song`
- `GET https://itunes.apple.com/search?term=...&media=music&entity=musicArtist`
- `GET https://itunes.apple.com/lookup?id=...`

## Validation

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`

## Notes

- `npm run dev` and `npm run build` use `--webpack` for stable Windows compatibility with the current local Next.js setup.
- Audius image hosts can vary, so the UI intentionally uses native image tags for remote artwork.
