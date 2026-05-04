"use client";

import { Play, Pause, SkipForward, Volume2, VolumeX } from "lucide-react";
import { usePlayerStore } from "@/store/player-store";
import { formatDuration } from "@/lib/utils";
import { extractYouTubeId, getYouTubeEmbedUrl } from "@/lib/youtube";

export default function Player() {
  const {
    currentTrack,
    isPlaying,
    volume,
    togglePlay,
    setVolume,
    playNext,
  } = usePlayerStore();

  if (!currentTrack) return null;

  const youtubeId = currentTrack.youtubeUrl
    ? extractYouTubeId(currentTrack.youtubeUrl)
    : null;

  return (
    <div className="fixed bottom-0 md:bottom-0 left-0 md:left-64 right-0 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800 z-40 mb-16 md:mb-0">
      {/* Spotify embed */}
      {currentTrack.platform === "spotify" && currentTrack.spotifyUrl && (
        <div className="hidden">
          <iframe
            src={`https://open.spotify.com/embed/track/${currentTrack.id}?utm_source=generator&theme=0`}
            width="100%"
            height="80"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title={`Spotify player: ${currentTrack.title}`}
          />
        </div>
      )}

      {/* YouTube embed */}
      {youtubeId && (
        <div className="hidden">
          <iframe
            src={getYouTubeEmbedUrl(youtubeId)}
            width="100%"
            height="80"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="lazy"
            title={`YouTube player: ${currentTrack.title}`}
          />
        </div>
      )}

      <div className="flex items-center gap-4 px-4 py-3">
        {/* Track info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-md bg-zinc-800 flex-shrink-0 overflow-hidden">
            {currentTrack.coverUrl !== "/placeholder-album.svg" ? (
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-fuchsia-600 to-cyan-500" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {currentTrack.title}
            </p>
            <p className="text-xs text-zinc-400 truncate">
              {currentTrack.artist}
            </p>
          </div>
          {currentTrack.duration > 0 && (
            <span className="text-xs text-zinc-500 hidden sm:block">
              {formatDuration(currentTrack.duration)}
            </span>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform"
            aria-label={isPlaying ? "Pausar" : "Reproduzir"}
          >
            {isPlaying ? (
              <Pause size={18} className="text-black" />
            ) : (
              <Play size={18} className="text-black ml-0.5" />
            )}
          </button>
          <button
            onClick={playNext}
            className="text-zinc-400 hover:text-white transition-colors"
            aria-label="Próxima"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* Volume (desktop only) */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setVolume(volume === 0 ? 80 : 0)}
            className="text-zinc-400 hover:text-white transition-colors"
            aria-label={volume === 0 ? "Ativar som" : "Silenciar"}
          >
            {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 accent-fuchsia-500"
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
}
