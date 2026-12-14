import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://vint-music.vercel.app"),
  title: { default: "Vint", template: "%s · Vint" },
  description: "Música, letras sincronizadas y tus playlists, sin cuentas.",
};

export const viewport: Viewport = { themeColor: "#0e0e10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${manrope.variable} antialiased`}>
      <body>
        {children}
      </body>
    </html>
  );
}
