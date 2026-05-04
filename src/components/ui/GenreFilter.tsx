"use client";

import type { BrazilianGenre } from "@/types";
import { GENRE_LABELS, GENRE_COLORS } from "@/types";
import { cn } from "@/lib/utils";

interface GenreFilterProps {
  selected: BrazilianGenre | null;
  onSelect: (genre: BrazilianGenre | null) => void;
}

const GENRES = Object.keys(GENRE_LABELS) as BrazilianGenre[];

export default function GenreFilter({ selected, onSelect }: GenreFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label="Filtrar por gênero">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
          selected === null
            ? "bg-white text-black border-white"
            : "bg-zinc-900 text-zinc-400 border-zinc-700 hover:text-white hover:border-zinc-500",
        )}
      >
        Todos
      </button>
      {GENRES.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(selected === genre ? null : genre)}
          className={cn(
            "px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
            selected === genre
              ? "text-white border-transparent"
              : "bg-zinc-900 text-zinc-400 border-zinc-700 hover:text-white hover:border-zinc-500",
          )}
          style={
            selected === genre
              ? { backgroundColor: GENRE_COLORS[genre], borderColor: GENRE_COLORS[genre] }
              : undefined
          }
        >
          {GENRE_LABELS[genre]}
        </button>
      ))}
    </div>
  );
}
