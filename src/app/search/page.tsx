import type { Metadata } from "next";
import { SearchShell } from "@/components/search/search-shell";

export const metadata: Metadata = {
  title: "Пошук",
  description: "Шукайте треки та артистів через Audius і iTunes у MusicWave.",
};

export default function SearchPage() {
  return <SearchShell />;
}
