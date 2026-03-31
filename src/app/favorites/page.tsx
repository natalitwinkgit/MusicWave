import type { Metadata } from "next";
import { FavoritesShell } from "@/components/favorites/favorites-shell";

export const metadata: Metadata = {
  title: "Улюблені треки",
  description:
    "Особиста сторінка зі збереженими треками MusicWave, яка формується локально у браузері користувача.",
  alternates: {
    canonical: "/favorites",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function FavoritesPage() {
  return <FavoritesShell />;
}
