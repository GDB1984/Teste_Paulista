import { NextResponse } from "next/server";
import { searchSpotify, getTopTracksBrazil } from "@/lib/spotify";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (query) {
    const results = await searchSpotify(query);
    return NextResponse.json(results);
  }

  const topTracks = await getTopTracksBrazil();
  return NextResponse.json({ tracks: topTracks });
}
