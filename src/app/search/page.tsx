import type { Metadata } from "next";
import { SearchShell } from "@/components/search/search-shell";

export const metadata: Metadata = {
  title: "Пошук треків і артистів",
  description:
    "Сторінка пошуку MusicWave допомагає знаходити треки, жанри та артистів через Audius і iTunes в одному інтерфейсі.",
  alternates: {
    canonical: "/search",
  },
};

export default function SearchPage() {
  return <SearchShell />;
}
