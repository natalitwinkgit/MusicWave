import Link from "next/link";
import { ArtworkFrame } from "@/components/ui/artwork-frame";
import { formatCompactNumber, truncateText } from "@/lib/format";
import type { Artist } from "@/types/audius";

interface ArtistCardProps {
  artist: Artist;
}

export function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/65 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-300/20 hover:bg-slate-950/80">
      <div className="relative">
        <ArtworkFrame
          alt={`Обкладинка профілю артиста ${artist.name}`}
          className="aspect-[5/4]"
          rounded="xl"
          src={artist.coverUrl ?? artist.avatarUrl}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-end gap-4">
            <ArtworkFrame
              alt={`Фото артиста ${artist.name}`}
              className="h-20 w-20 shrink-0 rounded-[1.5rem] border-white/15"
              rounded="lg"
              src={artist.avatarUrl}
            />
            <div className="min-w-0">
              <Link
                className="font-display text-xl font-semibold text-white transition hover:text-sky-200"
                href={`/artist/${artist.handle}`}
              >
                {truncateText(artist.name, 28)}
              </Link>
              <p className="mt-1 text-sm text-slate-300">@{artist.handle}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5 pt-0">
        <p className="text-sm leading-7 text-slate-300">
          {truncateText(artist.bio, 120)}
        </p>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>
            {artist.source === "itunes"
              ? "Попереднє прослуховування iTunes"
              : `${formatCompactNumber(artist.followerCount)} підписників`}
          </span>
          <span>
            {artist.trackCount > 0 ? `${artist.trackCount} треків` : "Профіль артиста"}
          </span>
        </div>
      </div>
    </article>
  );
}
