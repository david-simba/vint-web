import { create } from "zustand";
import { persist, type PersistStorage } from "zustand/middleware";
import type { Album, Artist, ArtistInput, Track } from "@/shared/types";

export type LocalPlaylist = { id: string; name: string; tracks: Track[] };

export type Library = {
  name: string;
  favorites: Track[];
  playlists: LocalPlaylist[];
  albums: Album[];
  artists: Artist[];
  recent: Track[];
  plays: Record<string, { name: string; count: number }>;
  hideAppBanner: boolean;
};

const KEY = "vint:library";
const EMPTY: Library = { name: "", favorites: [], playlists: [], albums: [], artists: [], recent: [], plays: {}, hideAppBanner: false };

const storage: PersistStorage<Library> = {
  getItem(key) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      // La primera versión guardaba los datos sin la envoltura de zustand.
      return saved && !("state" in saved) ? { state: saved, version: 0 } : saved;
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Almacenamiento lleno o bloqueado: la sesión sigue en memoria.
    }
  },
  removeItem: (key) => localStorage.removeItem(key),
};

export const useLibrary = create<Library & { hydrated: boolean }>()(
  persist(() => ({ ...EMPTY, hydrated: false as boolean }), {
    name: KEY,
    storage,
    skipHydration: true,
    partialize: ({ name, favorites, playlists, albums, artists, recent, plays, hideAppBanner }) => ({
      name,
      favorites,
      playlists,
      albums,
      artists,
      recent,
      plays,
      hideAppBanner,
    }),
  }),
);

/** Lee lo guardado y sigue los cambios hechos en otras pestañas. */
export function syncLibrary() {
  const load = async () => {
    await useLibrary.persist.rehydrate();
    if (!useLibrary.getState().hydrated) useLibrary.setState({ hydrated: true });
  };
  const onStorage = (e: StorageEvent) => e.key === KEY && void load();
  void load();
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}

const toggleIn = <T extends { id: string }>(list: T[], item: T) =>
  list.some((x) => x.id === item.id) ? list.filter((x) => x.id !== item.id) : [item, ...list];

const unique = (tracks: Track[]) => [...new Map(tracks.map((t) => [t.id, t])).values()];

const update = useLibrary.setState;

const editPlaylist = (id: string, change: (p: LocalPlaylist) => LocalPlaylist) =>
  update((l) => ({ playlists: l.playlists.map((p) => (p.id === id ? change(p) : p)) }));

export const library = {
  setName: (name: string) => update({ name }),
  toggleFavorite: (track: Track) => update((l) => ({ favorites: toggleIn(l.favorites, track) })),
  toggleAlbum: (album: Album) => update((l) => ({ albums: toggleIn(l.albums, album) })),
  toggleArtist: (artist: Artist) => update((l) => ({ artists: toggleIn(l.artists, artist) })),

  createPlaylist(name: string, tracks: Track[] = []) {
    const id = crypto.randomUUID();
    update((l) => ({ playlists: [{ id, name, tracks: unique(tracks) }, ...l.playlists] }));
    return id;
  },
  renamePlaylist: (id: string, name: string) => editPlaylist(id, (p) => ({ ...p, name })),
  deletePlaylist: (id: string) => update((l) => ({ playlists: l.playlists.filter((p) => p.id !== id) })),
  addToPlaylist: (id: string, track: Track) => editPlaylist(id, (p) => ({ ...p, tracks: unique([...p.tracks, track]) })),
  removeFromPlaylist: (id: string, trackId: string) =>
    editPlaylist(id, (p) => ({ ...p, tracks: p.tracks.filter((t) => t.id !== trackId) })),

  recordPlay(track: Track) {
    update((l) => {
      const plays = { ...l.plays };
      if (track.artistId) {
        plays[track.artistId] = { name: track.artist, count: (plays[track.artistId]?.count ?? 0) + 1 };
      }
      return { plays, recent: [track, ...l.recent.filter((t) => t.id !== track.id)].slice(0, 30) };
    });
  },
  hideAppBanner: () => update({ hideAppBanner: true }),
  clear: () => update(EMPTY),
};

/** Hasta 10 artistas, los que acepta el backend: primero los guardados y luego los más escuchados. */
export function tasteArtists({ artists, plays }: Pick<Library, "artists" | "plays">): ArtistInput[] {
  const saved = artists.map((a) => ({ id: a.id, name: a.name }));
  const played = Object.entries(plays)
    .sort(([, a], [, b]) => b.count - a.count)
    .map(([id, { name }]) => ({ id, name }));
  return [...new Map([...saved, ...played].map((a) => [a.id, a])).values()].slice(0, 10);
}
