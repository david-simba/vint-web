import { http } from "@/core/http/httpClient";
import type {
  Album,
  AlbumDetail,
  Artist,
  ArtistDetail,
  ArtistInput,
  Category,
  Discography,
  LyricLine,
  PlaylistDetail,
  PlaylistSummary,
  Track,
} from "@/shared/types";

const enc = encodeURIComponent;
type Signal = AbortSignal | undefined;

export const api = {
  searchSongs: (q: string, limit = 20, signal?: Signal) =>
    http<{ results: Track[] }>(`/search/songs?q=${enc(q)}&limit=${limit}`, { signal }),
  searchAlbums: (q: string, signal?: Signal) => http<{ results: Album[] }>(`/search/albums?q=${enc(q)}&limit=20`, { signal }),
  searchArtists: (q: string, signal?: Signal) => http<{ results: Artist[] }>(`/search/artists?q=${enc(q)}&limit=20`, { signal }),
  artist: (id: string, signal?: Signal) => http<ArtistDetail>(`/artist/${enc(id)}?lite=1`, { signal }),
  artistSongs: (id: string, signal?: Signal) => http<{ tracks: Track[] }>(`/artist/${enc(id)}/songs`, { signal }),
  discography: (id: string, signal?: Signal) => http<Discography>(`/artist/${enc(id)}/discography`, { signal }),
  artistMix: (id: string, name: string) => http<{ tracks: Track[] }>(`/home/mix/${enc(id)}?name=${enc(name)}`),
  artistRadio: (id: string) => http<{ tracks: Track[] }>(`/home/radio/${enc(id)}`),
  album: (id: string, signal?: Signal) => http<AlbumDetail>(`/album/${enc(id)}`, { signal }),
  playlist: (id: string, signal?: Signal) => http<PlaylistDetail>(`/playlist/${enc(id)}`, { signal }),
  queue: (videoId: string, signal?: Signal) => http<{ tracks: Track[] }>(`/queue/${enc(videoId)}`, { signal }),
  lyrics: (title: string, artist: string, signal?: Signal) =>
    http<{ lines: LyricLine[] }>(`/lyrics?title=${enc(title)}&artist=${enc(artist)}`, { signal }),
  video: (title: string, artist: string, signal?: Signal) =>
    http<{ videoId: string | null }>(`/video?title=${enc(title)}&artist=${enc(artist)}`, { signal }),
  explore: (signal?: Signal) => http<{ categories: Category[] }>("/explore", { signal }),
  category: (id: string, signal?: Signal) =>
    http<{ title: string; playlists: PlaylistSummary[] }>(`/explore/${enc(id)}`, { signal }),
  home: (artists: ArtistInput[], signal?: Signal) =>
    http<{ sections: { title: string; tracks: Track[] }[] }>("/home", { body: { artists }, signal }),
  homePlaylists: (artists: ArtistInput[], signal?: Signal) =>
    http<{ sections: { title: string; playlists: PlaylistSummary[] }[] }>("/home/playlists", { body: { artists }, signal }),
  quickMix: (artists: ArtistInput[]) => http<{ tracks: Track[] }>("/home/quick-mix", { body: { artists } }),
  spotifyPlaylist: (url: string) =>
    http<{ title: string; tracks: { title: string; artist: string }[] }>(`/spotify/playlist?url=${enc(url)}`),
};
