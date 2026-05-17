import { SAMPLE_GAMES } from '@/lib/seed-data'
import type { Game } from '@/types'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, BookmarkPlus, Heart, ShoppingBag, Calendar } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function GameDetailPage({ params }: Props) {
  const { slug } = await params
  const raw = SAMPLE_GAMES.find(g => g.slug === slug)
  if (!raw) notFound()

  const game: Game = { ...raw, id: 'mock', created_at: '' }

  const regions: Array<{ key: keyof Game; flag: string; label: string }> = [
    { key: 'release_na', flag: '🇺🇸', label: 'North America' },
    { key: 'release_eu', flag: '🇪🇺', label: 'Europe' },
    { key: 'release_jp', flag: '🇯🇵', label: 'Japan' },
    { key: 'release_as', flag: '🌏', label: 'Asia' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/browse" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Browse
      </Link>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Cover */}
        <div className="shrink-0 w-full md:w-56">
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#16213e] border border-white/10">
            {game.cover_url ? (
              <Image src={game.cover_url} alt={game.title} fill className="object-cover" sizes="224px" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/20 text-sm">No cover</div>
            )}
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#e84393] hover:bg-[#d63080] text-white rounded-lg font-medium text-sm transition-colors">
              <BookmarkPlus className="w-4 h-4" /> Add to Collection
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm transition-colors">
              <Heart className="w-4 h-4" /> Add to Wishlist
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm transition-colors">
              <ShoppingBag className="w-4 h-4" /> Pre-order
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 space-y-5">
          <div>
            {game.is_limited && (
              <span className="bg-amber-500 text-black text-xs font-bold px-2 py-0.5 rounded mr-2">LIMITED</span>
            )}
            {game.is_upcoming && (
              <span className="bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded mr-2">UPCOMING</span>
            )}
            <h1 className="text-3xl font-bold mt-2">{game.title}</h1>
            <div className="text-white/50 mt-1">
              {[game.publisher, game.developer].filter(Boolean).join(' / ')}
            </div>
          </div>

          {game.genre?.length && (
            <div className="flex flex-wrap gap-2">
              {game.genre.map(g => (
                <Link key={g} href={`/browse?genre=${g}`} className="bg-white/10 hover:bg-white/15 px-3 py-1 rounded-full text-sm text-white/70 hover:text-white transition-colors">
                  {g}
                </Link>
              ))}
            </div>
          )}

          {game.description && (
            <p className="text-white/60 leading-relaxed">{game.description}</p>
          )}

          {/* Release dates */}
          <div className="bg-[#16213e] border border-white/10 rounded-xl p-4 space-y-3">
            <h2 className="font-semibold flex items-center gap-2 text-sm text-white/70">
              <Calendar className="w-4 h-4" /> Release Dates
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {regions.map(({ key, flag, label }) => {
                const date = game[key] as string | null
                return (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-xl">{flag}</span>
                    <div>
                      <div className="text-xs text-white/40">{label}</div>
                      <div className="text-sm font-medium">
                        {date ? new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return SAMPLE_GAMES.map(g => ({ slug: g.slug }))
}
