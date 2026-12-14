"use client";

import { useEffect, useRef } from "react";
import { Cover } from "@/shared/components/ui/Cover";
import { mountPlayer, player, useCurrentTrack, usePlayer } from "@/shared/store/player";

const offscreen = "invisible fixed top-0 -left-[9999px] size-52";

/**
 * YouTube pone el audio y queda detrás de la portada, que es lo que se ve y lo que recibe el mouse.
 * El nodo del iframe nunca se mueve en el DOM (se reiniciaría): solo cambia de posición con CSS.
 */
export function PlayerVideo() {
  const host = useRef<HTMLDivElement>(null);
  const track = useCurrentTrack();
  const expanded = usePlayer((s) => s.expanded);

  useEffect(() => mountPlayer(host.current!), []);

  const position = !track
    ? offscreen
    : expanded
      ? "fixed top-16 left-1/2 z-50 size-(--np-m) -translate-x-1/2 lg:top-(--np-top) lg:left-(--np-left) lg:size-(--np-w) lg:translate-x-0"
      : // En escritorio va dentro del panel; en celular la barra ya muestra la portada.
        `${offscreen} lg:visible lg:relative lg:left-0 lg:size-full`;

  return (
    <div className={`overflow-hidden rounded-xl bg-black shadow-2xl ${position}`}>
      <div ref={host} inert className="size-full" />
      {track && (
        <button type="button" onClick={player.toggle} aria-label="Reproducir o pausar desde la portada" className="absolute inset-0">
          <Cover src={track.albumImageUrl} className="size-full rounded-none!" />
        </button>
      )}
    </div>
  );
}
