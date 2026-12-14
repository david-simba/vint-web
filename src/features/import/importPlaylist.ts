import { api } from "@/shared/api/endpoints";
import type { Track } from "@/shared/types";

export type ImportSource = { type: "spotify"; url: string } | { type: "youtube"; id: string };

export function parseImportLink(input: string): ImportSource | null {
  const text = input.trim();
  if (/^(spotify:playlist:|https:\/\/open\.spotify\.com\/(intl-[a-z-]+\/)?playlist\/)[A-Za-z0-9]+/.test(text)) {
    return { type: "spotify", url: text };
  }
  try {
    const url = new URL(text);
    const id = url.searchParams.get("list");
    if (/(^|\.)youtube\.com$|^youtu\.be$/.test(url.hostname) && id) return { type: "youtube", id };
  } catch {
    // No es una URL.
  }
  return null;
}

export type ImportResult = { title: string; tracks: Track[]; missing: string[] };

export async function importPlaylist(
  source: ImportSource,
  onProgress: (done: number, total: number) => void,
): Promise<ImportResult> {
  if (source.type === "youtube") {
    const { title, tracks } = await api.playlist(source.id);
    return { title, tracks, missing: [] };
  }

  // Spotify solo da título y artista: cada canción se busca en el catálogo, de 3 en 3.
  const { title, tracks } = await api.spotifyPlaylist(source.url);
  const found: (Track | undefined)[] = new Array(tracks.length);
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < tracks.length) {
      const i = next++;
      try {
        found[i] = (await api.searchSongs(`${tracks[i].title} ${tracks[i].artist}`, 1)).results[0];
      } catch {
        // Queda como no encontrada.
      }
      onProgress(++done, tracks.length);
    }
  };
  await Promise.all([worker(), worker(), worker()]);

  return {
    title,
    tracks: found.filter((t) => t !== undefined),
    missing: tracks.filter((_, i) => !found[i]).map((t) => `${t.title} · ${t.artist}`),
  };
}
