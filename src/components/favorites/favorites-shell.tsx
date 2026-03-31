"use client";

import Link from "next/link";
import { QuickPlayButton } from "@/components/audio/quick-play-button";
import { useFavorites } from "@/components/providers/favorites-provider";
import { ArtworkFrame } from "@/components/ui/artwork-frame";
import { EmptyState } from "@/components/ui/empty-state";
import { FavoriteButton } from "@/components/ui/favorite-button";
import { LoadingCards } from "@/components/ui/loading-cards";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatSourceBadge } from "@/lib/format";

export function FavoritesShell() {
  const { favorites, isReady } = useFavorites();

  return (
    <div className="space-y-8">
      <SectionHeading
        description="Тут зберігаються треки, які ви додали до обраного. Сторінка формується локально в браузері та не призначена для індексації пошуковими системами."
        eyebrow="Особиста добірка"
        level={1}
        title={`Улюблені треки${isReady ? ` (${favorites.length})` : ""}`}
      />

      {!isReady ? <LoadingCards count={4} /> : null}

      {isReady && favorites.length === 0 ? (
        <EmptyState
          actionHref="/search"
          actionLabel="Знайти музику"
          description="Зберігайте треки одним кліком, і вони миттєво з'являться тут. Список тримається в localStorage, тому ваші вибрані композиції не зникнуть після перезавантаження."
          title="Поки що без улюблених"
        />
      ) : null}

      {isReady && favorites.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((track, index) => (
            <article
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/65 transition hover:-translate-y-1 hover:border-sky-300/20 hover:bg-slate-950/80"
              key={`${track.id}-${index}`}
            >
              <Link className="block" href={`/track/${track.id}`}>
                <ArtworkFrame
                  alt={`Обкладинка треку ${track.title}`}
                  className="aspect-square"
                  src={track.artworkUrl}
                />
              </Link>
              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      className="font-display text-xl font-semibold text-white transition hover:text-sky-200"
                      href={`/track/${track.id}`}
                    >
                      {track.title}
                    </Link>
                    <p className="mt-1 text-sm text-slate-300">
                      <Link
                        className="transition hover:text-white"
                        href={`/artist/${track.artistHandle}`}
                      >
                        {track.artistName}
                      </Link>
                    </p>
                    <p className="mt-2 text-xs text-sky-100/85">
                      {formatSourceBadge(track.source, track.playbackType)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <QuickPlayButton track={track} />
                    <FavoriteButton track={track} />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>{track.genre}</span>
                  <span>{track.durationLabel}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
