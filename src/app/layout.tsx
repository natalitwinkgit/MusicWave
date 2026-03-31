import { GlobalPlaybackBar } from "@/components/audio/global-playback-bar";
import type { Metadata } from "next";
import { Exo_2, IBM_Plex_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AccessibilityProvider } from "@/components/providers/accessibility-provider";
import { FavoritesProvider } from "@/components/providers/favorites-provider";
import { PlaybackProvider } from "@/components/providers/playback-provider";
import { APP_DESCRIPTION, APP_KEYWORDS, APP_NAME, SITE_URL } from "@/lib/constants";
import "./globals.css";

const bodyFont = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const displayFont = Exo_2({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${APP_NAME} - музичний сайт для пошуку треків`,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  keywords: APP_KEYWORDS,
  applicationName: APP_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: APP_NAME,
    description: APP_DESCRIPTION,
    url: SITE_URL,
    siteName: APP_NAME,
    locale: "uk_UA",
    type: "website",
    images: [
      {
        url: "/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "MusicWave neon music discovery interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: ["/og-cover.svg"],
  },
  category: "music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
      lang="uk"
    >
      <body suppressHydrationWarning className="min-h-full">
        <AccessibilityProvider>
          <a className="skip-link" href="#main-content">
            Перейти до основного вмісту
          </a>
          <PlaybackProvider>
            <FavoritesProvider>
              <div className="site-shell relative min-h-screen overflow-hidden">
                <div className="accessibility-decor pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                  <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-fuchsia-600/15 blur-[9rem]" />
                  <div className="absolute bottom-[-6rem] left-[-8rem] h-[26rem] w-[26rem] rounded-full bg-sky-500/12 blur-[8rem]" />
                  <div className="absolute right-[-8rem] top-1/4 h-[24rem] w-[24rem] rounded-full bg-indigo-500/14 blur-[8rem]" />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:120px_120px] opacity-20" />
                </div>
                <SiteHeader />
                <main
                  className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-10 pb-32 sm:px-6 lg:px-8"
                  id="main-content"
                >
                  {children}
                </main>
                <SiteFooter />
                <GlobalPlaybackBar />
              </div>
            </FavoritesProvider>
          </PlaybackProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
