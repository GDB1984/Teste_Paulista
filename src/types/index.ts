export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  coverUrl: string;
  duration: number;
  previewUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  platform: "spotify" | "youtube" | "both";
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genres: string[];
  followers: number;
  spotifyUrl?: string;
  youtubeUrl?: string;
}

export interface Album {
  id: string;
  name: string;
  artistName: string;
  artistId: string;
  coverUrl: string;
  releaseDate: string;
  totalTracks: number;
  tracks: Track[];
}

export interface Camp {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  genre: BrazilianGenre;
  tracks: Track[];
  createdBy: string;
  createdAt: string;
  likes: number;
  isPublic: boolean;
}

export type BrazilianGenre =
  | "trap"
  | "funk"
  | "indie-br"
  | "mpb"
  | "sertanejo"
  | "pagode"
  | "rap-br"
  | "pop-br"
  | "rock-br"
  | "bossa-nova";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  camps: Camp[];
}

export interface SearchResults {
  tracks: Track[];
  artists: Artist[];
  albums: Album[];
}

export const GENRE_LABELS: Record<BrazilianGenre, string> = {
  trap: "Trap BR",
  funk: "Funk",
  "indie-br": "Indie BR",
  mpb: "MPB",
  sertanejo: "Sertanejo",
  pagode: "Pagode",
  "rap-br": "Rap BR",
  "pop-br": "Pop BR",
  "rock-br": "Rock BR",
  "bossa-nova": "Bossa Nova",
};

export const GENRE_COLORS: Record<BrazilianGenre, string> = {
  trap: "#ff006e",
  funk: "#fb5607",
  "indie-br": "#8338ec",
  mpb: "#3a86ff",
  sertanejo: "#ffbe0b",
  pagode: "#06d6a0",
  "rap-br": "#e63946",
  "pop-br": "#f72585",
  "rock-br": "#7209b7",
  "bossa-nova": "#4cc9f0",
};
