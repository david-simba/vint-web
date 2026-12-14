import type { Metadata } from "next";

import { LandingPage } from "@/features/landing/LandingPage";

export const metadata: Metadata = {
  title: { absolute: "Vint | Tu música, sin límites" },
  description:
    "Vint es una app de música para Android: busca, escucha, canta la letra, descarga para escuchar sin conexión y deja que un DJ con IA elija lo siguiente.",
  authors: [{ name: "David Simba" }],
  creator: "David Simba",
  publisher: "David Simba",
  alternates: { canonical: "/app" },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "/app",
    siteName: "Vint",
    title: "Vint | Tu música, sin límites",
    description:
      "Busca, escucha, canta la letra y descarga tu música. Con un DJ con IA que elige lo siguiente.",
    images: [
      {
        url: "/vint/vint-logo-512.png",
        width: 512,
        height: 512,
        alt: "Vint",
      },
    ],
  },
};

export default function Page() {
  return <LandingPage />;
}
