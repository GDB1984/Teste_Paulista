import Link from "next/link";
import type { Artist } from "@/types";
import { formatFollowers } from "@/lib/utils";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link
      href={`/artist/${artist.id}`}
      className="group flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-zinc-800/50 transition-colors"
    >
      <div className="w-32 h-32 rounded-full overflow-hidden bg-zinc-800 ring-2 ring-transparent group-hover:ring-fuchsia-500/50 transition-all">
        {artist.imageUrl !== "/placeholder-artist.svg" ? (
          <img
            src={artist.imageUrl}
            alt={artist.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-fuchsia-600 to-purple-800" />
        )}
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-white group-hover:text-fuchsia-400 transition-colors">
          {artist.name}
        </p>
        <p className="text-xs text-zinc-500">
          {formatFollowers(artist.followers)} seguidores
        </p>
      </div>
    </Link>
  );
}
