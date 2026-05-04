import Link from "next/link";
import { Heart, Music } from "lucide-react";
import type { Camp } from "@/types";
import { GENRE_LABELS, GENRE_COLORS } from "@/types";

interface CampCardProps {
  camp: Camp;
}

export default function CampCard({ camp }: CampCardProps) {
  const genreColor = GENRE_COLORS[camp.genre];

  return (
    <Link
      href={`/camps/${camp.id}`}
      className="group relative flex flex-col rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all hover:shadow-lg hover:shadow-fuchsia-500/5"
    >
      <div className="relative h-40 overflow-hidden">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background: `linear-gradient(135deg, ${genreColor}33, ${genreColor}11)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <span
            className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2"
            style={{ backgroundColor: `${genreColor}33`, color: genreColor }}
          >
            {GENRE_LABELS[camp.genre]}
          </span>
          <h3 className="text-lg font-bold text-white leading-tight">
            {camp.name}
          </h3>
        </div>
      </div>

      <div className="p-3">
        <p className="text-xs text-zinc-400 line-clamp-2 mb-3">
          {camp.description}
        </p>
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            <Music size={12} />
            {camp.tracks.length} faixas
          </span>
          <span className="flex items-center gap-1">
            <Heart size={12} />
            {camp.likes.toLocaleString("pt-BR")}
          </span>
        </div>
      </div>
    </Link>
  );
}
