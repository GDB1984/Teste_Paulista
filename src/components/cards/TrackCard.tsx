"use client";

import { Play } from "lucide-react";
import Link from "next/link";
import type { Track } from "@/types";
import { formatDuration } from "@/lib/utils";
import { usePlayerStore } from "@/store/player-store";

interface TrackCardProps {
  track: Track;
  index?: number;
}

export default function TrackCard({ track, index }: TrackCardProps) {
  const setTrack = usePlayerStore((s) => s.setTrack);

  return (
    <div className="group flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-800/50 transition-colors">
      {index !== undefined && (
        <span className="w-6 text-right text-sm text-zinc-500 group-hover:hidden">
          {index + 1}
        </span>
      )}
      {index !== undefined && (
        <button
          onClick={() => setTrack(track)}
          className="w-6 hidden group-hover:flex items-center justify-center text-fuchsia-400"
          aria-label={`Reproduzir ${track.title}`}
        >
          <Play size={14} />
        </button>
      )}

      <div className="w-10 h-10 rounded bg-zinc-800 flex-shrink-0 overflow-hidden">
        {track.coverUrl !== "/placeholder-album.svg" ? (
          <img
            src={track.coverUrl}
            alt={track.album}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-fuchsia-700 to-purple-900" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{track.title}</p>
        <Link
          href={`/artist/${track.artistId}`}
          className="text-xs text-zinc-400 hover:text-fuchsia-400 transition-colors truncate block"
        >
          {track.artist}
        </Link>
      </div>

      <Link
        href={`/album/${track.albumId}`}
        className="hidden sm:block text-xs text-zinc-500 hover:text-zinc-300 truncate max-w-[150px] transition-colors"
      >
        {track.album}
      </Link>

      {track.duration > 0 && (
        <span className="text-xs text-zinc-500 w-12 text-right">
          {formatDuration(track.duration)}
        </span>
      )}

      {index === undefined && (
        <button
          onClick={() => setTrack(track)}
          className="opacity-0 group-hover:opacity-100 text-fuchsia-400 transition-opacity"
          aria-label={`Reproduzir ${track.title}`}
        >
          <Play size={16} />
        </button>
      )}
    </div>
  );
}
