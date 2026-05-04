"use client";

import { useState } from "react";
import { Tent } from "lucide-react";
import CampCard from "@/components/cards/CampCard";
import GenreFilter from "@/components/ui/GenreFilter";
import type { BrazilianGenre } from "@/types";
import { MOCK_CAMPS } from "@/lib/mock-data";

export default function CampsPage() {
  const [selectedGenre, setSelectedGenre] = useState<BrazilianGenre | null>(
    null,
  );

  const filteredCamps = selectedGenre
    ? MOCK_CAMPS.filter((c) => c.genre === selectedGenre)
    : MOCK_CAMPS;

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
          <Tent size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Camps</h1>
          <p className="text-sm text-zinc-400">
            Playlists temáticas da comunidade
          </p>
        </div>
      </div>

      <div className="mb-6">
        <GenreFilter selected={selectedGenre} onSelect={setSelectedGenre} />
      </div>

      {filteredCamps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCamps.map((camp) => (
            <CampCard key={camp.id} camp={camp} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Tent size={48} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-zinc-500 text-lg">
            Nenhum Camp encontrado nesse gênero
          </p>
          <p className="text-zinc-600 text-sm mt-1">
            Tente selecionar outro gênero ou crie o seu Camp
          </p>
        </div>
      )}
    </div>
  );
}
