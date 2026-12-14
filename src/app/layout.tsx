import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import { Nav } from "@/features/layout/Nav";
import { Shell } from "@/features/layout/Shell";
import { TopBar } from "@/features/layout/TopBar";
import { PlayerDock } from "@/features/player/components/PlayerDock";
import { Providers } from "@/shared/components/Providers";
import { TrackMenu } from "@/shared/components/tracks/TrackMenu";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Vint", template: "%s · Vint" },
  description: "Música, letras sincronizadas y tus playlists, sin cuentas.",
};

export const viewport: Viewport = { themeColor: "#0e0e10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${manrope.variable} antialiased`}>
      <body>
        <Providers>
          <Suspense>
            <Nav />
          </Suspense>
          <Suspense>
            <TopBar />
          </Suspense>
          <Shell>{children}</Shell>
          <PlayerDock />
          <TrackMenu />
        </Providers>
      </body>
    </html>
  );
}
