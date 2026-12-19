"use client";

import { useEffect, useRef } from "react";
import { Cover } from "@/shared/components/ui/Cover";
import { mountPlayer, player, useCurrentTrack, usePlayer } from "@/shared/store/player";

const offscreen = "invisible fixed top-0 -left-[9999px] size-52";

/**
 * YouTube pone el audio y queda detrás de la portada; solo se descubre al ver un videoclip.
 * El mouse lo recibe siempre un botón encima, para que pausar pase por la app (y por la sala).
 * El nodo del iframe nunca se mueve en el DOM (se reiniciaría): solo cambia de posición con CSS.
 */
export function PlayerVideo() {
  const host = useRef<HTMLDivElement>(null);
  const track = useCurrentTrack();
  const expanded = usePlayer((s) => s.expanded);

  const video = usePlayer((s) => s.clip !== null) && !!track;

  useEffect(() => mountPlayer(host.current!), []);

  const position = !track
    ? offscreen
    : expanded
      ? "fixed top-16 left-1/2 z-50 size-(--np-m) -translate-x-1/2 lg:top-(--np-top) lg:left-(--np-left) lg:size-(--np-w) lg:translate-x-0"
      : // En escritorio va dentro del panel; en celular la barra ya muestra la portada.
        `${offscreen} lg:visible lg:relative lg:left-0 lg:size-full`;

  return (
    <div className={`overflow-hidden rounded-xl ${video ? "flex items-center" : "bg-black shadow-2xl"} ${position}`}>
      <div ref={host} inert className={video ? "aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl" : "size-full"} />
      {track && (
        <button type="button" onClick={player.toggle} aria-label="Reproducir o pausar" className="absolute inset-0">
          {!video && <Cover src={track.albumImageUrl} className="size-full rounded-none!" />}
        </button>
      )}
    </div>
  );
}
