import type { Track, Artist, Album, SearchResults } from "@/types";

const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

async function getAccessToken(): Promise<string> {
  const clientId = process.env.SPOTIFY_CLIENT_ID ?? "";
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET ?? "";

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
    },
    body: "grant_type=client_credentials",
    next: { revalidate: 3500 },
  });

  const data = await response.json();
  return data.access_token;
}

function mapSpotifyTrack(item: Record<string, unknown>): Track {
  const album = item.album as Record<string, unknown> | undefined;
  const artists = item.artists as Array<Record<string, unknown>> | undefined;
  const images = album?.images as Array<{ url: string }> | undefined;
  const externalUrls = item.external_urls as Record<string, string> | undefined;

  return {
    id: item.id as string,
    title: item.name as string,
    artist: artists?.[0]?.name as string ?? "Unknown",
    artistId: artists?.[0]?.id as string ?? "",
    album: album?.name as string ?? "",
    albumId: album?.id as string ?? "",
    coverUrl: images?.[0]?.url ?? "/placeholder-album.svg",
    duration: item.duration_ms as number ?? 0,
    previewUrl: item.preview_url as string | undefined,
    spotifyUrl: externalUrls?.spotify,
    platform: "spotify",
  };
}

function mapSpotifyArtist(item: Record<string, unknown>): Artist {
  const images = item.images as Array<{ url: string }> | undefined;
  const followers = item.followers as Record<string, unknown> | undefined;
  const externalUrls = item.external_urls as Record<string, string> | undefined;

  return {
    id: item.id as string,
    name: item.name as string,
    imageUrl: images?.[0]?.url ?? "/placeholder-artist.svg",
    genres: (item.genres as string[]) ?? [],
    followers: (followers?.total as number) ?? 0,
    spotifyUrl: externalUrls?.spotify,
  };
}

export async function getTopTracksBrazil(): Promise<Track[]> {
  const token = await getAccessToken();

  const response = await fetch(
    `${SPOTIFY_API_BASE}/playlists/37i9dQZEVXbMXbN3EUUhlg/tracks?limit=20`,
    {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) return getMockTopTracks();

  const data = await response.json();
  return (data.items as Array<Record<string, unknown>>).map(
    (item) => mapSpotifyTrack(item.track as Record<string, unknown>),
  );
}

export async function searchSpotify(query: string): Promise<SearchResults> {
  const token = await getAccessToken();

  const response = await fetch(
    `${SPOTIFY_API_BASE}/search?q=${encodeURIComponent(query)}&type=track,artist,album&market=BR&limit=10`,
    {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 300 },
    },
  );

  if (!response.ok) return { tracks: [], artists: [], albums: [] };

  const data = await response.json();
  const tracks = data.tracks as Record<string, unknown> | undefined;
  const artists = data.artists as Record<string, unknown> | undefined;
  const albums = data.albums as Record<string, unknown> | undefined;

  return {
    tracks: ((tracks?.items as Array<Record<string, unknown>>) ?? []).map(mapSpotifyTrack),
    artists: ((artists?.items as Array<Record<string, unknown>>) ?? []).map(mapSpotifyArtist),
    albums: ((albums?.items as Array<Record<string, unknown>>) ?? []).map((item) => {
      const albumArtists = item.artists as Array<Record<string, unknown>> | undefined;
      const images = item.images as Array<{ url: string }> | undefined;

      return {
        id: item.id as string,
        name: item.name as string,
        artistName: albumArtists?.[0]?.name as string ?? "Unknown",
        artistId: albumArtists?.[0]?.id as string ?? "",
        coverUrl: images?.[0]?.url ?? "/placeholder-album.svg",
        releaseDate: item.release_date as string ?? "",
        totalTracks: item.total_tracks as number ?? 0,
        tracks: [],
      };
    }),
  };
}

export async function getArtistById(id: string): Promise<Artist | null> {
  const token = await getAccessToken();

  const response = await fetch(`${SPOTIFY_API_BASE}/artists/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 3600 },
  });

  if (!response.ok) return getMockArtist(id);

  const data = await response.json();
  return mapSpotifyArtist(data);
}

export async function getArtistTopTracks(id: string): Promise<Track[]> {
  const token = await getAccessToken();

  const response = await fetch(
    `${SPOTIFY_API_BASE}/artists/${id}/top-tracks?market=BR`,
    {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) return [];

  const data = await response.json();
  return ((data.tracks as Array<Record<string, unknown>>) ?? []).map(mapSpotifyTrack);
}

export async function getAlbumById(id: string): Promise<Album | null> {
  const token = await getAccessToken();

  const response = await fetch(`${SPOTIFY_API_BASE}/albums/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 3600 },
  });

  if (!response.ok) return getMockAlbum(id);

  const data = await response.json();
  const artists = data.artists as Array<Record<string, unknown>> | undefined;
  const images = data.images as Array<{ url: string }> | undefined;
  const trackItems = (data.tracks as Record<string, unknown>)?.items as Array<Record<string, unknown>> | undefined;

  return {
    id: data.id as string,
    name: data.name as string,
    artistName: artists?.[0]?.name as string ?? "Unknown",
    artistId: artists?.[0]?.id as string ?? "",
    coverUrl: images?.[0]?.url ?? "/placeholder-album.svg",
    releaseDate: data.release_date as string ?? "",
    totalTracks: data.total_tracks as number ?? 0,
    tracks: (trackItems ?? []).map((item) => ({
      id: item.id as string,
      title: item.name as string,
      artist: artists?.[0]?.name as string ?? "Unknown",
      artistId: artists?.[0]?.id as string ?? "",
      album: data.name as string,
      albumId: data.id as string,
      coverUrl: images?.[0]?.url ?? "/placeholder-album.svg",
      duration: item.duration_ms as number ?? 0,
      platform: "spotify" as const,
    })),
  };
}

function getMockTopTracks(): Track[] {
  return [
    { id: "1", title: "Ela Baila Sozinha", artist: "MC Zaac", artistId: "a1", album: "Hits BR", albumId: "al1", coverUrl: "/placeholder-album.svg", duration: 210000, platform: "spotify" },
    { id: "2", title: "Nosso Quadro", artist: "Ana Castela", artistId: "a2", album: "Boiadeira", albumId: "al2", coverUrl: "/placeholder-album.svg", duration: 195000, platform: "spotify" },
    { id: "3", title: "Deixa Eu Te Amar", artist: "Revelação", artistId: "a3", album: "Pagode Hits", albumId: "al3", coverUrl: "/placeholder-album.svg", duration: 240000, platform: "spotify" },
    { id: "4", title: "Malvadão 3", artist: "Xamã", artistId: "a4", album: "Trap BR", albumId: "al4", coverUrl: "/placeholder-album.svg", duration: 180000, platform: "spotify" },
    { id: "5", title: "Aquarela", artist: "Toquinho", artistId: "a5", album: "MPB Clássicos", albumId: "al5", coverUrl: "/placeholder-album.svg", duration: 260000, platform: "spotify" },
    { id: "6", title: "Facção", artist: "Orochi", artistId: "a6", album: "Trap Life", albumId: "al6", coverUrl: "/placeholder-album.svg", duration: 200000, platform: "spotify" },
    { id: "7", title: "Evidências", artist: "Chitãozinho & Xororó", artistId: "a7", album: "Sertanejo", albumId: "al7", coverUrl: "/placeholder-album.svg", duration: 280000, platform: "spotify" },
    { id: "8", title: "Sujeito de Sorte", artist: "Belchior", artistId: "a8", album: "Alucinação", albumId: "al8", coverUrl: "/placeholder-album.svg", duration: 230000, platform: "spotify" },
  ];
}

function getMockArtist(id: string): Artist {
  return {
    id,
    name: "Artista Brasileiro",
    imageUrl: "/placeholder-artist.svg",
    genres: ["mpb", "pop brasileiro"],
    followers: 1500000,
  };
}

function getMockAlbum(id: string): Album {
  return {
    id,
    name: "Álbum Brasileiro",
    artistName: "Artista BR",
    artistId: "a1",
    coverUrl: "/placeholder-album.svg",
    releaseDate: "2024-01-01",
    totalTracks: 10,
    tracks: [],
  };
}
