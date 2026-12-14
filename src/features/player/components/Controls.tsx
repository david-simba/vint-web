"use client";

import { Repeat, Repeat1, Shuffle, SkipBack, SkipForward } from "lucide-react";
import { IconButton } from "@/shared/components/ui/IconButton";
import { player, usePlayer } from "@/shared/store/player";
import { PlayButton } from "./PlayButton";

export function Controls({ large }: { large?: boolean }) {
  const shuffle = usePlayer((s) => s.shuffle);
  const repeat = usePlayer((s) => s.repeat);
  const RepeatIcon = repeat === "one" ? Repeat1 : Repeat;
  const repeatLabel = { off: "Repetir: no", all: "Repetir: toda la cola", one: "Repetir: esta canción" }[repeat];
  return (
    <div className={`flex items-center ${large ? "justify-between" : "justify-center gap-3"}`}>
      <IconButton label="Aleatorio" aria-pressed={shuffle} onClick={player.toggleShuffle}>
        <Shuffle className={`size-5 ${shuffle ? "text-accent" : "text-muted"}`} />
      </IconButton>
      <IconButton label="Anterior" onClick={player.previous}>
        <SkipBack className="size-5 fill-current" />
      </IconButton>
      <PlayButton variant={large ? "large" : "solid"} />
      <IconButton label="Siguiente" onClick={player.next}>
        <SkipForward className="size-5 fill-current" />
      </IconButton>
      <IconButton label={repeatLabel} onClick={player.cycleRepeat}>
        <RepeatIcon className={`size-5 ${repeat === "off" ? "text-muted" : "text-accent"}`} />
      </IconButton>
    </div>
  );
}
