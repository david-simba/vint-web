"use client";

import { Film, Music } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { useJam } from "@/shared/store/jam";
import { player, usePlayer } from "@/shared/store/player";
import type { Track } from "@/shared/types";
import { useClip } from "../useClip";

/** Solo aparece si la canción tiene videoclip. En una sala no: cada quien oiría algo distinto. */
export function ClipButton({ track, className = "" }: { track: Track; className?: string }) {
  const video = useClip(track);
  const watching = usePlayer((s) => s.clip !== null);
  const inRoom = useJam((s) => s.id !== null);
  if (inRoom || (!watching && !video)) return null;

  const Icon = watching ? Music : Film;
  return (
    <Button onClick={() => player.toggleClip(video)} className={`shrink-0 px-3! py-1.5! text-xs! ${className}`}>
      <Icon className="size-4" /> {watching ? "Volver a la canción" : "Ver videoclip"}
    </Button>
  );
}
