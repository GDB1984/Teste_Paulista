import { Clock, Calendar } from "lucide-react";
import TrackCard from "@/components/cards/TrackCard";
import Link from "next/link";
import { MOCK_TOP_TRACKS } from "@/lib/mock-data";

interface AlbumPageProps {
  params: Promise<{ id: string }>;
}

export default async function AlbumPage({ params }: AlbumPageProps) {
  const { id } = await params;

  const album = {
    id,
    name: "Álbum Brasileiro",
    artistName: "Artista BR",
    artistId: "a1",
    coverUrl: "/placeholder-album.svg",
    releaseDate: "2024-06-15",
    totalTracks: 10,
  };

  const tracks = MOCK_TOP_TRACKS.slice(0, album.totalTracks);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-zinc-950" />
        <div className="relative p-6 md:p-10">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-xl overflow-hidden bg-zinc-800 shadow-2xl flex-shrink-0">
              <div className="w-full h-full bg-gradient-to-br from-purple-600 to-fuchsia-800" />
            </div>
            <div className="flex flex-col justify-end">
              <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-400 mb-1">
                Álbum
              </p>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                {album.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-zinc-400">
                <Link
                  href={`/artist/${album.artistId}`}
                  className="font-medium text-white hover:text-fuchsia-400 transition-colors"
                >
                  {album.artistName}
                </Link>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(album.releaseDate).getFullYear()}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {album.totalTracks} faixas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Track List */}
      <div className="px-4 md:px-8 py-6">
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 divide-y divide-zinc-800/50">
          {tracks.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
