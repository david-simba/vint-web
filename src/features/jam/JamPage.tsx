"use client";

import { Radio } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, buttonStyle } from "@/shared/components/ui/Button";
import { Cover } from "@/shared/components/ui/Cover";
import { Loading } from "@/shared/components/ui/Loading";
import { jam, useJam } from "@/shared/store/jam";
import type { JamSnapshot } from "@/shared/types";

/** Pantalla de invitación. Unirse exige un clic: sin él, el navegador no deja sonar el audio. */
export function JamPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const current = useJam((s) => s.id);
  const [room, setRoom] = useState<JamSnapshot | "missing" | null>(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    let cancelled = false;
    jam
      .peek(id)
      .then((snap) => !cancelled && setRoom(snap))
      .catch(() => !cancelled && setRoom("missing"));
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (!room) return <Loading />;

  if (room === "missing") {
    return (
      <Card title="Esta sala ya no existe" text="Las salas terminan cuando todos se van. Pídele a tu amigo que cree una nueva.">
        <Link href="/" className={buttonStyle(true)}>
          Ir al inicio
        </Link>
      </Card>
    );
  }

  const track = room.queue[room.index];
  const here = current === id;

  const join = async () => {
    setJoining(true);
    try {
      await jam.join(id);
      router.replace("/");
    } catch {
      setRoom("missing");
    }
  };

  return (
    <Card
      title="Te invitaron a escuchar juntos"
      text={room.members > 0 ? `${room.members} ${room.members === 1 ? "persona está" : "personas están"} escuchando ahora.` : "La sala está esperando a que alguien entre."}
    >
      {track && (
        <div className="mx-auto mb-5 flex w-full max-w-xs items-center gap-3 rounded-xl bg-raised p-2 text-left">
          <Cover src={track.albumImageUrl} className="size-14 shrink-0 rounded-lg" />
          <div className="min-w-0">
            <p className="text-xs font-bold text-accent">{room.playing ? "Suena ahora" : "En pausa"}</p>
            <p className="truncate font-semibold">{track.title}</p>
            <p className="truncate text-sm text-muted">{track.artist}</p>
          </div>
        </div>
      )}
      {here ? (
        <Link href="/" className={buttonStyle(true)}>
          Ya estás en la sala
        </Link>
      ) : (
        <Button primary disabled={joining} onClick={join}>
          {joining ? "Entrando…" : "Unirme y escuchar"}
        </Button>
      )}
    </Card>
  );
}

function Card({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-linear-to-br from-accent to-sun text-page">
        <Radio className="size-7" />
      </span>
      <h1 className="mt-5 text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-2 mb-6 text-muted">{text}</p>
      {children}
    </div>
  );
}
