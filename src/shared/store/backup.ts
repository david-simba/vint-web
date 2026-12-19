import { useLibrary, type Library, type LocalPlaylist } from "./library";

type Item = Record<string, unknown>;

const isItem = (x: unknown): x is Item => typeof x === "object" && x !== null && !Array.isArray(x);
const list = (x: unknown) => (Array.isArray(x) ? x.filter(isItem) : []);
const has = (...keys: string[]) => (x: Item) => keys.every((key) => typeof x[key] === "string");
const isTrack = has("id", "title", "artist");

/** Junta dos listas sin repetir: lo que ya estaba en el navegador se queda como está. */
function merge<T extends { id: string }>(current: T[], incoming: T[]) {
  return [...new Map([...current, ...incoming].reverse().map((x) => [x.id, x])).values()].reverse();
}

const tracks = (x: unknown) => list(x).filter(isTrack) as unknown as Library["favorites"];

export function exportLibrary() {
  const { name, favorites, playlists, albums, artists, recent, plays } = useLibrary.getState();
  const data = { app: "vint", name, favorites, playlists, albums, artists, recent, plays };
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  link.download = `vint-biblioteca-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/** Suma una copia a la biblioteca actual. Lanza un error si el archivo no es de Vint. */
export function importLibrary(text: string) {
  const data: unknown = JSON.parse(text);
  if (!isItem(data) || data.app !== "vint") throw new Error("No es una copia de Vint");

  useLibrary.setState((current) => {
    const playlists = list(data.playlists)
      .filter(has("id", "name"))
      .map((p) => ({ id: p.id as string, name: p.name as string, tracks: tracks(p.tracks) }));
    const merged = new Map<string, LocalPlaylist>(current.playlists.map((p) => [p.id, p]));
    for (const p of playlists) {
      const own = merged.get(p.id);
      merged.set(p.id, own ? { ...own, tracks: merge(own.tracks, p.tracks) } : p);
    }

    const plays = { ...current.plays };
    for (const [id, value] of Object.entries(isItem(data.plays) ? data.plays : {})) {
      if (!isItem(value) || typeof value.name !== "string" || typeof value.count !== "number") continue;
      // El mayor y no la suma: restaurar dos veces la misma copia no infla la cuenta.
      plays[id] = { name: value.name, count: Math.max(value.count, plays[id]?.count ?? 0) };
    }

    return {
      name: current.name || (typeof data.name === "string" ? data.name.slice(0, 40) : ""),
      favorites: merge(current.favorites, tracks(data.favorites)),
      playlists: [...merged.values()],
      albums: merge(current.albums, list(data.albums).filter(has("id", "title")) as unknown as Library["albums"]),
      artists: merge(current.artists, list(data.artists).filter(has("id", "name")) as unknown as Library["artists"]),
      recent: merge(current.recent, tracks(data.recent)).slice(0, 30),
      plays,
    };
  });
}
