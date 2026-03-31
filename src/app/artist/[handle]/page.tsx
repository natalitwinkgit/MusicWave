/* eslint-disable @next/next/no-img-element */

import type { Metadata } from "next";
import Link from "next/link";
import { TrackListItem } from "@/components/tracks/track-list-item";
import { ArtworkFrame } from "@/components/ui/artwork-frame";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { APP_NAME } from "@/lib/constants";
import {
  formatCompactNumber,
  formatSourceBadge,
  truncateText,
} from "@/lib/format";
import { getArtistByHandle, getArtistTracks } from "@/lib/audius/service";

interface ArtistPageProps {
  params: Promise<{
    handle: string;
  }>;
}

export async function generateMetadata({
  params,
}: ArtistPageProps): Promise<Metadata> {
  const { handle } = await params;

  try {
    const artist = await getArtistByHandle(handle);
    const description = truncateText(
      artist.bio ||
        `Переглядайте профіль артиста ${artist.name}, його треки та коротку інформацію на ${APP_NAME}.`,
      150,
    );

    return {
      title: artist.name,
      description,
      alternates: {
        canonical: `/artist/${handle}`,
      },
      openGraph: {
        title: `${artist.name} - артист у MusicWave`,
        description,
        url: `/artist/${handle}`,
      },
    };
  } catch {
    return {
      title: "Сторінка артиста",
      description: "Сторінка артиста на музичному сайті MusicWave.",
    };
  }
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { handle } = await params;
  let artistData: Awaited<ReturnType<typeof getArtistByHandle>>;
  let tracksData: Awaited<ReturnType<typeof getArtistTracks>>;

  try {
    artistData = await getArtistByHandle(handle);
    tracksData = await getArtistTracks(artistData.id, 12);
  } catch {
    return (
      <ErrorState
        description="Не вдалося отримати профіль артиста або список треків з Audius / iTunes."
        title="Сторінка артиста тимчасово недоступна"
      />
    );
  }

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/70 shadow-[0_40px_120px_-70px_rgba(96,165,250,0.55)]">
        {artistData.coverUrl ? (
          <img
            alt={`Фонове зображення артиста ${artistData.name}`}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
            src={artistData.coverUrl}
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.22),_transparent_36%),linear-gradient(135deg,_rgba(3,7,18,0.96),_rgba(10,14,30,0.92)_56%,_rgba(45,20,74,0.86))]" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(2,6,23,0.24),_rgba(2,6,23,0.95))]" />
        <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-end lg:p-10">
          <ArtworkFrame
            alt={`Фото артиста ${artistData.name}`}
            className="h-32 w-32 sm:h-40 sm:w-40"
            src={artistData.avatarUrl}
          />
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-100">
                Профіль артиста
              </span>
              {artistData.isVerified ? (
                <span className="rounded-full border border-sky-300/30 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-100">
                  Підтверджено в Audius
                </span>
              ) : artistData.source === "itunes" ? (
                <span className="rounded-full border border-sky-300/30 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-100">
                  Артист з iTunes preview
                </span>
              ) : null}
            </div>
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {artistData.name}
              </h1>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-slate-300">
                @{artistData.handle}
              </p>
            </div>
            <p className="max-w-3xl text-sm leading-8 text-slate-200 sm:text-base">
              {artistData.bio}
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-100">
              <StatPill
                label={artistData.source === "itunes" ? "Каталог" : "Підписники"}
                value={
                  artistData.source === "itunes"
                    ? "iTunes"
                    : formatCompactNumber(artistData.followerCount)
                }
              />
              <StatPill
                label="Треки"
                value={
                  artistData.source === "itunes"
                    ? String(tracksData.length)
                    : String(artistData.trackCount)
                }
              />
              {artistData.location ? (
                <StatPill label="Локація" value={artistData.location} />
              ) : null}
              <StatPill
                label="Формат"
                value={formatSourceBadge(artistData.source, "preview")}
              />
              {artistData.website ? (
                <Link
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 transition hover:bg-white/15"
                  href={artistData.website}
                  rel="noreferrer"
                  target="_blank"
                >
                  {artistData.source === "itunes" ? "Apple Music" : "Офіційний сайт"}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          description={
            artistData.source === "itunes"
              ? "Швидкі preview цього артиста, отримані через iTunes Search API."
              : "Усі доступні треки цього артиста, отримані напряму з Audius."
          }
          eyebrow="Дискографія"
          title={`Треки ${artistData.name}`}
        />
        {tracksData.length > 0 ? (
          <div className="space-y-3">
            {tracksData.map((track, index) => (
              <TrackListItem index={index} key={track.id} track={track} />
            ))}
          </div>
        ) : (
          <EmptyState
            actionHref="/search"
            actionLabel="Пошукати інших артистів"
            description="У цього артиста поки немає доступних треків для відображення."
            title="Дискографія порожня"
          />
        )}
      </section>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2">
      <span className="text-slate-300">{label}: </span>
      <span className="text-white">{value}</span>
    </div>
  );
}
