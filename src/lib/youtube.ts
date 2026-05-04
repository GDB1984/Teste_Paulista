import type { Track, SearchResults } from "@/types";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

export async function searchYouTube(query: string): Promise<SearchResults> {
  const apiKey = process.env.YOUTUBE_API_KEY ?? "";

  if (!apiKey) {
    return { tracks: [], artists: [], albums: [] };
  }

  const response = await fetch(
    `${YOUTUBE_API_BASE}/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoCategoryId=10&regionCode=BR&maxResults=10&key=${apiKey}`,
    { next: { revalidate: 300 } },
  );

  if (!response.ok) return { tracks: [], artists: [], albums: [] };

  const data = await response.json();
  const items = data.items as Array<Record<string, unknown>> | undefined;

  const tracks: Track[] = (items ?? []).map((item) => {
    const id = item.id as Record<string, unknown>;
    const snippet = item.snippet as Record<string, unknown>;
    const thumbnails = snippet?.thumbnails as Record<string, Record<string, unknown>> | undefined;

    return {
      id: `yt-${id?.videoId as string}`,
      title: snippet?.title as string ?? "",
      artist: snippet?.channelTitle as string ?? "",
      artistId: "",
      album: "",
      albumId: "",
      coverUrl: (thumbnails?.high?.url as string) ?? "/placeholder-album.svg",
      duration: 0,
      youtubeUrl: `https://www.youtube.com/watch?v=${id?.videoId as string}`,
      platform: "youtube" as const,
    };
  });

  return { tracks, artists: [], albums: [] };
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
}

export function extractYouTubeId(url: string): string | null {
  const regex =
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/;
  const match = url.match(regex);
  return match?.[1] ?? null;
}
