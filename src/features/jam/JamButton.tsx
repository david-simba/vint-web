"use client";

import { Radio } from "lucide-react";
import { jam, useJam } from "@/shared/store/jam";

/** Botón de la barra superior: muestra cuántos están en la sala y abre su ventana. */
export function JamButton() {
  const live = useJam((s) => s.id !== null);
  const members = useJam((s) => s.members);
  return (
    <button
      type="button"
      onClick={() => jam.setOpen(true)}
      title="Escuchar juntos"
      className={`flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold hover:scale-105 ${live ? "bg-accent text-page" : "bg-raised"}`}
    >
      <Radio className="size-4" />
      {live ? `En sala · ${members || 1}` : "Escuchar juntos"}
    </button>
  );
}
