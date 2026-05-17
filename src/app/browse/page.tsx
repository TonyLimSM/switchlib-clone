import { Suspense } from 'react'
import FilterBar from '@/components/games/FilterBar'
import GameCard from '@/components/games/GameCard'
import { SAMPLE_GAMES } from '@/lib/seed-data'
import type { Game } from '@/types'

interface BrowseProps {
  searchParams: Promise<{ q?: string; region?: string; genre?: string; publisher?: string; filter?: string }>
}

export default async function BrowsePage({ searchParams }: BrowseProps) {
  const params = await searchParams
  const { q, region, genre, publisher, filter } = params

  // Filter from seed data (replace with Supabase query once connected)
  let games = SAMPLE_GAMES.map((g, i) => ({ ...g, id: `browse-${i}`, created_at: '' } as Game))

  if (q) {
    const lq = q.toLowerCase()
    games = games.filter(g =>
      g.title.toLowerCase().includes(lq) ||
      g.publisher?.toLowerCase().includes(lq) ||
      g.developer?.toLowerCase().includes(lq)
    )
  }
  if (region) {
    const col = `release_${region}` as keyof Game
    games = games.filter(g => g[col] != null)
  }
  if (genre) {
    games = games.filter(g => g.genre?.includes(genre))
  }
  if (publisher) {
    games = games.filter(g => g.publisher === publisher)
  }
  if (filter === 'upcoming') games = games.filter(g => g.is_upcoming)
  if (filter === 'limited') games = games.filter(g => g.is_limited)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-1">Browse Games</h1>
        <p className="text-white/40 text-sm">{games.length} game{games.length !== 1 ? 's' : ''} found</p>
      </div>

      <Suspense>
        <FilterBar />
      </Suspense>

      {games.length === 0 ? (
        <div className="text-center py-20 text-white/30">
          <p className="text-lg">No games found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {games.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  )
}
