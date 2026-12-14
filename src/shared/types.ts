export type Track = {
  id: string; // videoId de YouTube
  title: string;
  artist: string;
  artistId: string | null;
  albumImageUrl: string | null;
  durationText: string;
};

export type Album = { id: string; title: string; thumbnailUrl: string | null; year: string | null };
export type Artist = { id: string; name: string; thumbnailUrl: string | null; subtitle: string | null };

export type ArtistDetail = {
  artist: Artist;
  topTracks: Track[];
  albums: Album[];
  songsBrowseId: string | null;
};

export type Discography = { albums: Album[]; singles: Album[]; eps: Album[] };

export type AlbumDetail = {
  id: string;
  title: string;
  artist: string;
  year: string | null;
  thumbnailUrl: string | null;
  tracks: Track[];
};

export type PlaylistSummary = { id: string; title: string; subtitle: string; thumbnailUrl: string | null };
export type PlaylistDetail = { title: string; thumbnailUrl: string | null; tracks: Track[] };
export type Category = { id: string; title: string };
export type LyricLine = { timeMs: number; text: string };
export type ArtistInput = { id: string; name: string };
