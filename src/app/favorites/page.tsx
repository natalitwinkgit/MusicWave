import type { Metadata } from "next";
import { FavoritesShell } from "@/components/favorites/favorites-shell";

export const metadata: Metadata = {
  title: "Улюблені",
  description: "Локальна колекція збережених треків MusicWave.",
};

export default function FavoritesPage() {
  return <FavoritesShell />;
}
