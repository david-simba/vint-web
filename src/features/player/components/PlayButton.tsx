"use client";

import { Pause, Play } from "lucide-react";
import { IconButton } from "@/shared/components/ui/IconButton";
import { player, usePlayer } from "@/shared/store/player";

export function PlayButton({ variant }: { variant?: "large" | "solid" }) {
  const playing = usePlayer((s) => s.playing);
  const Icon = playing ? Pause : Play;
  return (
    <IconButton
      label={playing ? "Pausar" : "Reproducir"}
      onClick={player.toggle}
      className={variant ? `bg-ink text-page hover:scale-105 hover:bg-ink! ${variant === "large" ? "size-18!" : ""}` : ""}
    >
      <Icon className={`fill-current ${variant === "large" ? "size-7" : "size-5"}`} />
    </IconButton>
  );
}
