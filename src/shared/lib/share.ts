import { player } from "@/shared/store/player";
import type { Track } from "@/shared/types";

/** La canción viaja entera en el enlace: no hay que pedirla a nadie para mostrarla. */
export function songPath({ id, title, artist, artistId, albumImageUrl, durationText }: Track) {
  const params = new URLSearchParams({ title, artist, d: durationText });
  if (artistId) params.set("a", artistId);
  if (albumImageUrl) params.set("img", albumImageUrl);
  return `/song/${id}?${params}`;
}

/** Copia el enlace y avisa. */
export async function share(path: string) {
  try {
    await navigator.clipboard.writeText(new URL(path, location.origin).href);
    player.notify("Enlace copiado");
  } catch {
    player.notify("No se pudo copiar el enlace");
  }
}
