"use client";

import { startTransition, useDeferredValue, useEffect, useState } from "react";
import { ArtistCard } from "@/components/artists/artist-card";
import { TrackCard } from "@/components/tracks/track-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { LoadingCards } from "@/components/ui/loading-cards";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SearchResults } from "@/types/audius";

const EMPTY_RESULTS: SearchResults = {
  tracks: [],
  artists: [],
};

export function SearchShell() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim());
  const [results, setResults] = useState<SearchResults>(EMPTY_RESULTS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!deferredQuery) {
      setResults(EMPTY_RESULTS);
      setError(null);
      setHasSearched(false);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `/api/search?query=${encodeURIComponent(deferredQuery)}`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const payload = (await response.json()) as SearchResults;

        startTransition(() => {
          setResults(payload);
          setError(null);
          setHasSearched(true);
        });
      } catch {
        if (controller.signal.aborted) {
          return;
        }

        startTransition(() => {
          setResults(EMPTY_RESULTS);
          setError("Пошук тимчасово недоступний. Спробуйте ще раз за мить.");
          setHasSearched(true);
        });
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 350);

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [deferredQuery]);

  const hasResults = results.tracks.length > 0 || results.artists.length > 0;

  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_42%),linear-gradient(135deg,_rgba(8,15,35,0.96),_rgba(15,23,42,0.9)_56%,_rgba(36,18,61,0.8))] p-6 shadow-[0_30px_120px_-60px_rgba(56,189,248,0.45)] sm:p-8">
        <SectionHeading
          description="Шукайте треки, жанри та сторінки артистів одночасно в Audius і iTunes. Частина результатів одразу має 30-секундне preview, щоб ви могли швидко оцінити музику."
          eyebrow="Пошук музики"
          level={1}
          title="Знайдіть треки та артистів в одному місці"
        />
        <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-3">
          <label className="sr-only" htmlFor="search-query">
            Пошук треків або артистів
          </label>
          <input
            className="w-full rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300/30 focus:bg-white/10"
            id="search-query"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Наприклад: Zedd, house, cinematic, chill"
            type="search"
            value={query}
          />
        </div>
      </section>

      {error ? <ErrorState description={error} title="Не вдалося виконати пошук" /> : null}

      {isLoading ? <LoadingCards count={6} /> : null}

      {!deferredQuery && !isLoading ? (
        <EmptyState
          actionHref="/"
          actionLabel="Повернутися до добірок"
          description="Введіть назву треку, жанр або ім'я артиста, і MusicWave покаже релевантні результати з Audius та iTunes."
          title="Пошук ще чекає на ваш запит"
        />
      ) : null}

      {hasSearched && !hasResults && !isLoading && !error ? (
        <EmptyState
          actionHref="/search"
          actionLabel="Очистити пошук"
          description="Схоже, ні Audius, ні iTunes не повернули релевантних збігів. Спробуйте інший запит або коротшу фразу."
          title="Нічого не знайдено"
        />
      ) : null}

      {results.tracks.length > 0 ? (
        <section className="space-y-6">
          <SectionHeading
            description={`Знайдено ${results.tracks.length} треків для запиту “${deferredQuery}”. Результати можуть містити повні Audius-стріми та iTunes preview.`}
            eyebrow="Треки"
            title="Результати по треках"
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.tracks.map((track, index) => (
              <TrackCard
                accent={index % 2 === 0 ? "violet" : "sky"}
                key={track.id}
                track={track}
              />
            ))}
          </div>
        </section>
      ) : null}

      {results.artists.length > 0 ? (
        <section className="space-y-6">
          <SectionHeading
            description="Артисти, які найбільше відповідають вашому запиту."
            eyebrow="Артисти"
            title="Результати по артистах"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {results.artists.map((artist) => (
              <ArtistCard artist={artist} key={artist.id} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
