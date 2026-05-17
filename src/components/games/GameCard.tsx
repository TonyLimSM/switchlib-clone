'use client'

import Image from 'next/image'
import Link from 'next/link'
import { BookmarkPlus, Heart, ShoppingBag, Star } from 'lucide-react'
import type { Game } from '@/types'
import clsx from 'clsx'

interface GameCardProps {
  game: Game
  inCollection?: boolean
  inWishlist?: boolean
  inPreorder?: boolean
  onAdd?: (type: 'collection' | 'wishlist' | 'preorder') => void
}

export default function GameCard({ game, inCollection, inWishlist, inPreorder, onAdd }: GameCardProps) {
  const regions = [
    game.release_na && 'na',
    game.release_eu && 'eu',
    game.release_jp && 'jp',
    game.release_as && 'as',
  ].filter(Boolean)

  const regionFlags: Record<string, string> = { na: '🇺🇸', eu: '🇪🇺', jp: '🇯🇵', as: '🌏' }

  return (
    <div className="group bg-[#16213e] rounded-xl overflow-hidden border border-white/10 hover:border-[#e84393]/40 transition-all duration-200 hover:shadow-lg hover:shadow-[#e84393]/10 flex flex-col">
      {/* Cover */}
      <Link href={`/games/${game.slug}`} className="relative block aspect-[3/4] bg-[#0f0f23] overflow-hidden">
        {game.cover_url ? (
          <Image
            src={game.cover_url}
            alt={game.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/20 text-xs font-medium px-4 text-center">
            No cover
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {game.is_limited && (
            <span className="bg-amber-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded">LIMITED</span>
          )}
          {game.is_upcoming && (
            <span className="bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">UPCOMING</span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <Link href={`/games/${game.slug}`}>
          <h3 className="font-semibold text-sm text-white leading-tight line-clamp-2 hover:text-[#e84393] transition-colors">
            {game.title}
          </h3>
        </Link>

        <div className="text-xs text-white/50 space-y-0.5">
          {game.publisher && <div>{game.publisher}</div>}
          {game.genre?.length && (
            <div className="flex flex-wrap gap-1 mt-1">
              {game.genre.slice(0, 2).map(g => (
                <span key={g} className="bg-white/10 px-1.5 py-0.5 rounded text-white/60">{g}</span>
              ))}
            </div>
          )}
        </div>

        {/* Region flags */}
        {regions.length > 0 && (
          <div className="flex gap-1 text-sm">
            {regions.map(r => (
              <span key={r as string} title={r as string}>{regionFlags[r as string]}</span>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-1 mt-auto pt-1">
          <ActionBtn
            icon={<BookmarkPlus className="w-3.5 h-3.5" />}
            label="Collection"
            active={inCollection}
            activeColor="bg-[#e84393]"
            onClick={() => onAdd?.('collection')}
          />
          <ActionBtn
            icon={<Heart className="w-3.5 h-3.5" />}
            label="Wishlist"
            active={inWishlist}
            activeColor="bg-purple-500"
            onClick={() => onAdd?.('wishlist')}
          />
          <ActionBtn
            icon={<ShoppingBag className="w-3.5 h-3.5" />}
            label="Pre-order"
            active={inPreorder}
            activeColor="bg-blue-500"
            onClick={() => onAdd?.('preorder')}
          />
        </div>
      </div>
    </div>
  )
}

function ActionBtn({ icon, label, active, activeColor, onClick }: {
  icon: React.ReactNode
  label: string
  active?: boolean
  activeColor: string
  onClick?: () => void
}) {
  return (
    <button
      title={label}
      onClick={onClick}
      className={clsx(
        'flex-1 flex items-center justify-center py-1.5 rounded text-xs transition-colors',
        active
          ? `${activeColor} text-white`
          : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
      )}
    >
      {icon}
    </button>
  )
}
