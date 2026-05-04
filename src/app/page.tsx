import { Flame, TrendingUp, Sparkles } from "lucide-react";
import TrackCard from "@/components/cards/TrackCard";
import ArtistCard from "@/components/cards/ArtistCard";
import CampCard from "@/components/cards/CampCard";
import SectionHeader from "@/components/ui/SectionHeader";
import SearchInput from "@/components/ui/SearchInput";
import { MOCK_TOP_TRACKS, MOCK_ARTISTS, MOCK_CAMPS } from "@/lib/mock-data";

export default function HomePage() {
  const topTracks = MOCK_TOP_TRACKS;
  const featuredArtists = MOCK_ARTISTS;
  const featuredCamps = MOCK_CAMPS.slice(0, 4);

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-7xl mx-auto">
      {/* Hero */}
      <section className="mb-10">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-fuchsia-900/40 via-zinc-900 to-cyan-900/30 border border-zinc-800 p-6 md:p-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={20} className="text-fuchsia-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-fuchsia-400">
                Seu som, sua vibe
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 neon-text">
              Sonora BR
            </h1>
            <p className="text-zinc-400 text-sm md:text-base max-w-lg mb-6">
              O melhor da música brasileira num só lugar. Trap, Funk, MPB, Indie
              e muito mais.
            </p>
            <SearchInput />
          </div>
        </div>
      </section>

      {/* Top Hits Brasil */}
      <section className="mb-10">
        <SectionHeader title="Top Hits Brasil" href="/search?q=top+brasil" />
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20">
            <Flame size={14} className="text-fuchsia-400" />
            <span className="text-xs font-medium text-fuchsia-400">
              Em alta agora
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            <TrendingUp size={14} className="text-cyan-400" />
            <span className="text-xs font-medium text-cyan-400">
              Atualizado diariamente
            </span>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 divide-y divide-zinc-800/50">
          {topTracks.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index} />
          ))}
        </div>
      </section>

      {/* Featured Artists */}
      <section className="mb-10">
        <SectionHeader title="Artistas em Destaque" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {featuredArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>

      {/* Featured Camps */}
      <section className="mb-10">
        <SectionHeader title="Camps em Destaque" href="/camps" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredCamps.map((camp) => (
            <CampCard key={camp.id} camp={camp} />
          ))}
        </div>
      </section>
    </div>
  );
}
