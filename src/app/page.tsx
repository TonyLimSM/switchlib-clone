import Link from "next/link";
import GameCard from "@/components/games/GameCard";
import { SAMPLE_GAMES } from "@/lib/seed-data";
import type { Game } from "@/types";

// newest 8 games for the homepage showcase
const FEATURED = SAMPLE_GAMES.slice(0, 8).map((g, i) => ({ ...g, id: `mock-${i}`, created_at: '' } as Game));
const UPCOMING = SAMPLE_GAMES.filter(g => g.is_upcoming).map((g, i) => ({ ...g, id: `mock-up-${i}`, created_at: '' } as Game));

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-14">
      {/* Hero */}
      <section className="text-center py-10 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          Your Nintendo Switch{" "}
          <span className="text-[#e84393]">Physical Library</span>
        </h1>
        <p className="text-white/50 text-lg max-w-xl mx-auto">
          Track every cartridge you own, want, or plan to buy. Share your collection with the world.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link href="/auth/signup" className="px-6 py-3 bg-[#e84393] hover:bg-[#d63080] text-white font-semibold rounded-lg transition-colors">
            Start your collection
          </Link>
          <Link href="/browse" className="px-6 py-3 border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-semibold rounded-lg transition-colors">
            Browse games
          </Link>
        </div>
      </section>

      {/* Stats bar */}
      <section className="grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
        {[
          ['2,400+', 'Physical games'],
          ['4', 'Regions'],
          ['Free', 'Forever'],
        ].map(([val, label]) => (
          <div key={label} className="bg-[#16213e] border border-white/10 rounded-xl py-4">
            <div className="text-2xl font-bold text-[#e84393]">{val}</div>
            <div className="text-xs text-white/40 mt-0.5">{label}</div>
          </div>
        ))}
      </section>

      {/* Newest releases */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">Newest Releases</h2>
          <Link href="/browse" className="text-sm text-[#e84393] hover:underline">See all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {FEATURED.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Upcoming */}
      {UPCOMING.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">Upcoming Releases</h2>
            <Link href="/browse?filter=upcoming" className="text-sm text-[#e84393] hover:underline">See all →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {UPCOMING.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}

      {/* CTA banner */}
      <section className="bg-gradient-to-r from-[#e84393]/20 to-purple-900/20 border border-[#e84393]/20 rounded-2xl p-8 text-center space-y-3">
        <h2 className="text-2xl font-bold">Ready to start cataloging?</h2>
        <p className="text-white/50">Create a free account and start tracking your physical Switch collection today.</p>
        <Link href="/auth/signup" className="inline-block mt-2 px-6 py-2.5 bg-[#e84393] hover:bg-[#d63080] text-white font-semibold rounded-lg transition-colors">
          Create free account
        </Link>
      </section>
    </div>
  );
}
