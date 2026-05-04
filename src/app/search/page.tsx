import { Suspense } from "react";
import SearchInput from "@/components/ui/SearchInput";
import TrackCard from "@/components/cards/TrackCard";
import ArtistCard from "@/components/cards/ArtistCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { MOCK_TOP_TRACKS, MOCK_ARTISTS } from "@/lib/mock-data";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q ?? "";

  const filteredTracks = query
    ? MOCK_TOP_TRACKS.filter(
        (t) =>
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          t.artist.toLowerCase().includes(query.toLowerCase()),
      )
    : MOCK_TOP_TRACKS;

  const filteredArtists = query
    ? MOCK_ARTISTS.filter((a) =>
        a.name.toLowerCase().includes(query.toLowerCase()),
      )
    : MOCK_ARTISTS;

  return (
    <div className="px-4 md:px-8 py-6 md:py-10 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">Buscar</h1>

      <div className="mb-8">
        <Suspense>
          <SearchInput defaultValue={query} />
        </Suspense>
      </div>

      {query && (
        <p className="text-sm text-zinc-400 mb-6">
          Resultados para &ldquo;<span className="text-white">{query}</span>&rdquo;
        </p>
      )}

      {/* Artists */}
      {filteredArtists.length > 0 && (
        <section className="mb-10">
          <SectionHeader title="Artistas" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {filteredArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>
      )}

      {/* Tracks */}
      <section className="mb-10">
        <SectionHeader title="Músicas" />
        {filteredTracks.length > 0 ? (
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 divide-y divide-zinc-800/50">
            {filteredTracks.map((track, index) => (
              <TrackCard key={track.id} track={track} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-zinc-500 text-lg">Nenhum resultado encontrado</p>
            <p className="text-zinc-600 text-sm mt-1">
              Tente buscar por outro termo
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
