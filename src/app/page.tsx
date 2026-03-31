/* eslint-disable @next/next/no-img-element */

import type { Metadata } from "next";
import Link from "next/link";
import { ArtistCard } from "@/components/artists/artist-card";
import { TrackCard } from "@/components/tracks/track-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { APP_KEYWORDS, APP_NAME, GENRE_GRADIENTS } from "@/lib/constants";
import { formatCompactNumber } from "@/lib/format";
import { getHomePageData } from "@/lib/audius/service";

export const metadata: Metadata = {
  title: "Головна сторінка",
  description:
    "MusicWave - музичний сайт, де можна знаходити популярні треки, нові релізи та сторінки артистів з Audius в одному інтерфейсі.",
  keywords: [...APP_KEYWORDS, "популярні треки", "нові релізи"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${APP_NAME} - головна сторінка`,
    description:
      "Добірки популярних треків, свіжих релізів і артистів для швидкого музичного відкриття.",
    url: "/",
  },
};

export default async function HomePage() {
  let pageData: Awaited<ReturnType<typeof getHomePageData>>;

  try {
    pageData = await getHomePageData();
  } catch {
    return (
      <ErrorState
        description="Не вдалося завантажити домашню стрічку з Audius. Перевірте підключення або спробуйте оновити сторінку."
        title="Головна сторінка тимчасово недоступна"
      />
    );
  }

  const { trendingTracks, recentTracks, featuredArtists, genres } = pageData;
  const heroTrack = trendingTracks[0];

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_32%),linear-gradient(135deg,_rgba(3,7,18,0.96),_rgba(10,14,30,0.92)_55%,_rgba(45,20,74,0.86))] p-6 shadow-[0_40px_120px_-60px_rgba(56,189,248,0.55)] sm:p-8 lg:p-10">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,_rgba(168,85,247,0.12),_transparent_55%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-8">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300/75">
                Музичний сайт MusicWave
              </p>
              <h1 className="balanced-copy font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Лови хвилю нової музики без зайвого шуму.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                MusicWave об&apos;єднує популярні треки, свіжі релізи, сторінки артистів і зручний аудіоплеєр, щоб ви могли швидко шукати музику та слухати її онлайн.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center justify-center rounded-full border border-sky-300/30 bg-sky-400/10 px-5 py-3 text-sm font-medium text-white transition hover:border-sky-200/40 hover:bg-sky-400/20"
                href="/search"
              >
                Почати пошук
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
                href="/favorites"
              >
                Відкрити улюблені
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                label="Популярні треки"
                value={formatCompactNumber(trendingTracks.length)}
              />
              <StatCard
                label="Нові релізи"
                value={formatCompactNumber(recentTracks.length)}
              />
              <StatCard
                label="Топ артисти"
                value={formatCompactNumber(featuredArtists.length)}
              />
            </div>
          </div>

          {heroTrack ? (
            <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-fuchsia-200/80">
                Зараз у тренді
              </p>
              <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-white/10">
                {heroTrack.artworkUrl ? (
                  <img
                    alt={`Обкладинка треку ${heroTrack.title}`}
                    className="aspect-[4/3] w-full object-cover"
                    src={heroTrack.artworkUrl}
                  />
                ) : (
                  <div className="aspect-[4/3] w-full bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.24),_transparent_42%),linear-gradient(140deg,_rgba(15,23,42,1),_rgba(17,24,39,0.82)_55%,_rgba(10,10,18,1))]" />
                )}
              </div>
              <div className="mt-5 space-y-2">
                <Link
                  className="font-display text-2xl font-semibold text-white transition hover:text-sky-200"
                  href={`/track/${heroTrack.id}`}
                >
                  {heroTrack.title}
                </Link>
                <p className="text-sm text-slate-300">
                  <Link
                    className="transition hover:text-white"
                    href={`/artist/${heroTrack.artist.handle}`}
                  >
                    {heroTrack.artist.name}
                  </Link>
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2 text-sm text-slate-400">
                  <span>{heroTrack.genre}</span>
                  <span>{heroTrack.durationLabel}</span>
                  <span>{formatCompactNumber(heroTrack.playCount)} стрімів</span>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          description="Добірка треків, які зараз найчастіше слухають і додають до обраного на платформі Audius."
          eyebrow="Тренди"
          title="Популярні треки"
        />
        {trendingTracks.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {trendingTracks.map((track, index) => (
              <TrackCard
                accent={index % 2 === 0 ? "violet" : "sky"}
                key={track.id}
                track={track}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            description="Audius не повернув популярні треки для цього запиту."
            title="Немає трендових треків"
          />
        )}
      </section>

      <section className="space-y-6">
        <SectionHeading
          description="Свіжі музичні релізи, відсортовані за датою, щоб ви першими знаходили нові композиції."
          eyebrow="Релізи"
          title="Нові релізи"
        />
        {recentTracks.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {recentTracks.map((track, index) => (
              <TrackCard
                accent={index % 2 === 0 ? "sky" : "violet"}
                key={track.id}
                track={track}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            description="Поки немає нових релізів для показу."
            title="Стрічка релізів порожня"
          />
        )}
      </section>

      <section className="space-y-6">
        <SectionHeading
          description="Артисти з найпомітнішою присутністю на Audius, яких варто відкрити сьогодні."
          eyebrow="Артисти"
          title="Популярні артисти"
        />
        {featuredArtists.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredArtists.map((artist) => (
              <ArtistCard artist={artist} key={artist.id} />
            ))}
          </div>
        ) : (
          <EmptyState
            description="Не вдалося завантажити артистів."
            title="Артисти недоступні"
          />
        )}
      </section>

      <section className="space-y-6">
        <SectionHeading
          description="Жанри, які найчастіше зустрічаються у трендових треках і нових релізах MusicWave."
          eyebrow="Жанри"
          title="Блок жанрів"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {genres.map((genre, index) => (
            <article
              className={`overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br ${GENRE_GRADIENTS[index % GENRE_GRADIENTS.length]} p-5`}
              key={genre.name}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/65">
                Жанр #{String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                {genre.name}
              </h3>
              <p className="mt-2 text-sm text-slate-200/85">
                {genre.count} релевантних треків у поточній вибірці.
              </p>
              <Link
                className="mt-6 inline-flex items-center text-sm font-medium text-white transition hover:text-sky-100"
                href="/search"
              >
                Перейти до пошуку
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
        {label}
      </p>
      <p className="mt-3 font-display text-3xl font-semibold text-white">
        {value}
      </p>
    </div>
  );
}
