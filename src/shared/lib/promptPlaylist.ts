import { library } from "@/shared/store/library";

/** Pide el nombre y crea la playlist; devuelve su id, o null si se cancela. */
export function createPlaylist() {
  const name = window.prompt("Nombre de la playlist")?.trim();
  return name ? library.createPlaylist(name.slice(0, 80)) : null;
}
