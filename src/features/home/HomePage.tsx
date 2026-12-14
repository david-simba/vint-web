"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ByStudio } from "@/shared/components/ByStudio";
import { Moods } from "@/shared/components/Moods";
import { buttonStyle } from "@/shared/components/ui/Button";
import { Section } from "@/shared/components/ui/Heading";
import { Loading } from "@/shared/components/ui/Loading";
import { tasteArtists, useLibrary } from "@/shared/store/library";
import type { ArtistInput } from "@/shared/types";
import { AppBanner } from "./components/AppBanner";
import { ForYou } from "./components/ForYou";
import { Hero } from "./components/Hero";
import { MiniMix } from "./components/MiniMix";
import { QuickPicks } from "./components/QuickPicks";
import { TrackShelf } from "./components/TrackShelf";

export function HomePage() {
  // La biblioteca vive en el navegador: hasta leerla no se sabe si hay gustos guardados.
  const hydrated = useLibrary((s) => s.hydrated);
  return hydrated ? <Home /> : <Loading />;
}

function greeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Buenos días";
  return hour >= 12 && hour < 19 ? "Buenas tardes" : "Buenas noches";
}

function Home() {
  const name = useLibrary((s) => s.name);
  const recent = useLibrary((s) => s.recent);
  // Se fija al entrar para que el inicio no se recargue con cada canción que suena.
  const [artists] = useState<ArtistInput[]>(() => tasteArtists(useLibrary.getState()));
  const [hello] = useState(greeting);
  const known = artists.length > 0;

  const hero = (
    <Hero
      title={known ? (name ? `${hello}, ${name}` : hello) : "Tu música, sin límites."}
      text={known ? "Tu mini mix está listo para despegar." : "Busca a tu artista, guárdalo y el colibrí arma el resto."}
    >
      {known ? (
        <MiniMix artists={artists} />
      ) : (
        <>
          <Link href="/search?tab=artists" className={buttonStyle(true)}>
            <Search className="size-4" /> Buscar artistas
          </Link>
          <Link href="/import" className={buttonStyle()}>
            Importar una playlist
          </Link>
        </>
      )}
    </Hero>
  );

  return (
    <>
      <QuickPicks />
      {hero}
      <AppBanner />
      {recent.length > 0 && (
        <Section title="Vuelve a sonar">
          <TrackShelf tracks={recent.slice(0, 12)} />
        </Section>
      )}
      {known ? (
        <ForYou artists={artists} />
      ) : (
        <Section title="O elige un ánimo">
          <Moods limit={8} />
        </Section>
      )}
      {/* En escritorio la firma va junto al logo. */}
      <footer className="mt-12 text-center lg:hidden">
        <ByStudio />
      </footer>
    </>
  );
}
