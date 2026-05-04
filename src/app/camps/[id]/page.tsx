import { Heart, Share2, Music } from "lucide-react";
import TrackCard from "@/components/cards/TrackCard";
import { GENRE_LABELS, GENRE_COLORS } from "@/types";
import { MOCK_CAMPS } from "@/lib/mock-data";

interface CampDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CampDetailPage({ params }: CampDetailPageProps) {
  const { id } = await params;

  const camp = MOCK_CAMPS.find((c) => c.id === id) ?? MOCK_CAMPS[0];
  const genreColor = GENRE_COLORS[camp.genre];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `linear-gradient(180deg, ${genreColor}, transparent)`,
          }}
        />
        <div className="relative p-6 md:p-10">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div
              className="w-48 h-48 md:w-56 md:h-56 rounded-xl overflow-hidden shadow-2xl flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${genreColor}88, ${genreColor}22)`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <Music size={64} className="text-white/50" />
              </div>
            </div>
            <div className="flex flex-col justify-end">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 w-fit"
                style={{
                  backgroundColor: `${genreColor}33`,
                  color: genreColor,
                }}
              >
                {GENRE_LABELS[camp.genre]}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                {camp.name}
              </h1>
              <p className="text-sm text-zinc-400 mb-4 max-w-lg">
                {camp.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-zinc-400">
                <span>Por {camp.createdBy}</span>
                <span>{camp.tracks.length} faixas</span>
                <span className="flex items-center gap-1">
                  <Heart size={14} />
                  {camp.likes.toLocaleString("pt-BR")}
                </span>
              </div>

              <div className="flex gap-3 mt-6">
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-medium transition-colors">
                  <Heart size={16} />
                  Curtir
                </button>
                <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium transition-colors border border-zinc-700">
                  <Share2 size={16} />
                  Compartilhar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <div className="px-4 md:px-8 py-6">
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 divide-y divide-zinc-800/50">
          {camp.tracks.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
