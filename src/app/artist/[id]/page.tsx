import { ExternalLink } from "lucide-react";
import TrackCard from "@/components/cards/TrackCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { formatFollowers } from "@/lib/utils";
import { MOCK_ARTISTS, MOCK_TOP_TRACKS } from "@/lib/mock-data";

interface ArtistPageProps {
  params: Promise<{ id: string }>;
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { id } = await params;

  const artist = MOCK_ARTISTS.find((a) => a.id === id) ?? {
    id,
    name: "Artista",
    imageUrl: "/placeholder-artist.svg",
    genres: ["mpb"],
    followers: 0,
  };

  const topTracks = MOCK_TOP_TRACKS.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-900/30 to-zinc-950" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="flex items-end gap-6">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-zinc-800 border-4 border-zinc-900 shadow-2xl flex-shrink-0">
              <div className="w-full h-full bg-gradient-to-br from-fuchsia-600 to-purple-800" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-400 mb-1">
                Artista
              </p>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                {artist.name}
              </h1>
              <p className="text-sm text-zinc-400">
                {formatFollowers(artist.followers)} seguidores
              </p>
              <div className="flex gap-2 mt-3">
                {artist.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 rounded-full text-xs bg-zinc-800 text-zinc-300 border border-zinc-700"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 md:px-8 py-6">
        {/* External links */}
        <div className="flex gap-3 mb-8">
          {artist.spotifyUrl && (
            <a
              href={artist.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 hover:bg-green-500 text-white text-sm font-medium transition-colors"
            >
              <ExternalLink size={14} />
              Spotify
            </a>
          )}
          {artist.youtubeUrl && (
            <a
              href={artist.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors"
            >
              <ExternalLink size={14} />
              YouTube
            </a>
          )}
        </div>

        {/* Top Tracks */}
        <section className="mb-10">
          <SectionHeader title="Músicas Populares" />
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 divide-y divide-zinc-800/50">
            {topTracks.map((track, index) => (
              <TrackCard key={track.id} track={track} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
