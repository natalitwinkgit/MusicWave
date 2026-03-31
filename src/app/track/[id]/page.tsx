import type { Metadata } from "next";
import Link from "next/link";
import { AudioPlayer } from "@/components/audio/audio-player";
import { TrackListItem } from "@/components/tracks/track-list-item";
import { ArtworkFrame } from "@/components/ui/artwork-frame";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { APP_NAME } from "@/lib/constants";
import {
  formatCompactNumber,
  formatLongDate,
  formatSourceBadge,
  truncateText,
} from "@/lib/format";
import { getMoreFromArtist, getTrackById } from "@/lib/audius/service";

interface TrackPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({
  params,
}: TrackPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const track = await getTrackById(id);
    const description = truncateText(
      track.description ??
        `Слухайте трек ${track.title} від ${track.artist.name} на ${APP_NAME} та переглядайте пов'язані музичні рекомендації.`,
      150,
    );

    return {
      title: track.title,
      description,
      alternates: {
        canonical: `/track/${id}`,
      },
      openGraph: {
        title: `${track.title} - ${track.artist.name}`,
        description,
        url: `/track/${id}`,
      },
    };
  } catch {
    return {
      title: "Сторінка треку",
      description: "Сторінка треку на музичному сайті MusicWave.",
    };
  }
}

export default async function TrackPage({ params }: TrackPageProps) {
  const { id } = await params;
  let trackData: Awaited<ReturnType<typeof getTrackById>>;
  let moreTracksData: Awaited<ReturnType<typeof getMoreFromArtist>>;

  try {
    trackData = await getTrackById(id);
    moreTracksData = await getMoreFromArtist(trackData.artist.id, trackData.id, 5);
  } catch {
    return (
      <ErrorState
        description="Не вдалося завантажити трек або пов'язану добірку з Audius / iTunes."
        title="Сторінка треку тимчасово недоступна"
      />
    );
  }

  const releaseDate =
    formatLongDate(trackData.releaseDate) ?? trackData.releaseLabel;

  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div className="space-y-5 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-[0_40px_120px_-70px_rgba(96,165,250,0.55)]">
          <ArtworkFrame
            alt={`Обкладинка треку ${trackData.title}`}
            className="aspect-square"
            src={trackData.artworkUrl}
          />
          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              {trackData.genre}
            </span>
            <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1.5 text-sky-100">
              {formatSourceBadge(trackData.source, trackData.playbackType)}
            </span>
            {trackData.mood ? (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                {trackData.mood}
              </span>
            ) : null}
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              {trackData.durationLabel}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
              Сторінка треку
            </p>
            <div>
              <h1 className="balanced-copy font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {trackData.title}
              </h1>
              <p className="mt-3 text-base text-slate-300">
                <Link
                  className="transition hover:text-white"
                  href={`/artist/${trackData.artist.handle}`}
                >
                  {trackData.artist.name}
                </Link>
              </p>
            </div>
            <p className="max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
              {trackData.description ??
                "Опис до цього треку поки недоступний, але потік відтворення та основні метадані вже підготовлені для MusicWave."}
            </p>
            {trackData.albumName ? (
              <p className="text-sm text-slate-400">
                Реліз: <span className="text-slate-200">{trackData.albumName}</span>
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <MetricCard
              label={trackData.source === "itunes" ? "Тип" : "Стріми"}
              value={
                trackData.source === "itunes"
                  ? "30s Preview"
                  : formatCompactNumber(trackData.playCount)
              }
            />
            <MetricCard
              label={trackData.source === "itunes" ? "Джерело" : "Уподобання"}
              value={
                trackData.source === "itunes"
                  ? "iTunes"
                  : formatCompactNumber(trackData.favoriteCount)
              }
            />
            <MetricCard label="Реліз" value={releaseDate} />
          </div>

          <AudioPlayer key={trackData.id} track={trackData} />

          {trackData.tags.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {trackData.tags.map((tag) => (
                <span
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
                  key={tag}
                >
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          description="Ще кілька треків від цього артиста, щоб продовжити прослуховування."
          eyebrow="Більше музики"
          title={`Ще від ${trackData.artist.name}`}
        />
        {moreTracksData.length > 0 ? (
          <div className="space-y-3">
            {moreTracksData.map((item, index) => (
              <TrackListItem index={index} key={item.id} track={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            actionHref={`/artist/${trackData.artist.handle}`}
            actionLabel="Відкрити сторінку артиста"
            description="У цього артиста поки немає інших доступних треків для рекомендації."
            title="Більше треків не знайдено"
          />
        )}
      </section>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
        {label}
      </p>
      <p className="mt-3 font-display text-2xl font-semibold text-white">
        {value}
      </p>
    </div>
  );
}
