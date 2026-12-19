"use client";

import { Play } from "lucide-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Button, buttonStyle } from "@/shared/components/ui/Button";
import { Cover } from "@/shared/components/ui/Cover";
import { Empty } from "@/shared/components/ui/States";
import { player } from "@/shared/store/player";
import type { Track } from "@/shared/types";

// El enlace lo puede escribir cualquiera: solo se cargan portadas de donde salen las de verdad.
const COVER_HOSTS = /(^|\.)(googleusercontent\.com|ytimg\.com|ggpht\.com)$/;

function cover(url: string | null) {
  try {
    const parsed = new URL(url ?? "");
    return parsed.protocol === "https:" && COVER_HOSTS.test(parsed.hostname) ? parsed.href : null;
  } catch {
    return null;
  }
}

/** Canción recibida por enlace. Exige un clic: sin él, el navegador no deja sonar el audio. */
export function SongPage() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();
  const title = params.get("title");
  const artist = params.get("artist");

  if (!/^[\w-]{11}$/.test(id) || !title || !artist) return <Empty>Este enlace está incompleto.</Empty>;

  const track: Track = {
    id,
    title: title.slice(0, 200),
    artist: artist.slice(0, 200),
    artistId: params.get("a"),
    albumImageUrl: cover(params.get("img")),
    durationText: params.get("d") ?? "",
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center">
      <Cover src={track.albumImageUrl} className="size-56 shadow-2xl" />
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight break-words">{track.title}</h1>
      <p className="mt-1 text-muted">{track.artist}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Button primary onClick={() => player.play([track])}>
          <Play className="size-4 fill-current" /> Reproducir
        </Button>
        <Link href="/" className={buttonStyle()}>
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
