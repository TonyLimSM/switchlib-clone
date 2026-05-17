'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ALL_GENRES, ALL_PUBLISHERS } from '@/lib/seed-data'
import { Search, X } from 'lucide-react'
import { useCallback } from 'react'
import clsx from 'clsx'

const REGIONS = [
  { code: 'na', label: 'NA', flag: '🇺🇸' },
  { code: 'eu', label: 'EU', flag: '🇪🇺' },
  { code: 'jp', label: 'JP', flag: '🇯🇵' },
  { code: 'as', label: 'AS', flag: '🌏' },
]

export default function FilterBar() {
  const router = useRouter()
  const params = useSearchParams()

  const update = useCallback((key: string, value: string | null) => {
    const p = new URLSearchParams(params.toString())
    if (value) p.set(key, value)
    else p.delete(key)
    router.push(`/browse?${p.toString()}`)
  }, [params, router])

  const q = params.get('q') ?? ''
  const region = params.get('region')
  const genre = params.get('genre')
  const publisher = params.get('publisher')
  const filter = params.get('filter')

  const hasFilters = q || region || genre || publisher || filter

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          placeholder="Search games, publishers…"
          defaultValue={q}
          onChange={e => update('q', e.target.value || null)}
          className="w-full bg-[#16213e] border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e84393]/50"
        />
      </div>

      {/* Region pills */}
      <div className="flex gap-2 flex-wrap">
        {REGIONS.map(r => (
          <button
            key={r.code}
            onClick={() => update('region', region === r.code ? null : r.code)}
            className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border',
              region === r.code
                ? 'bg-[#e84393] border-[#e84393] text-white'
                : 'bg-transparent border-white/10 text-white/60 hover:border-white/30 hover:text-white'
            )}
          >
            {r.flag} {r.label}
          </button>
        ))}
        <button
          onClick={() => update('filter', filter === 'upcoming' ? null : 'upcoming')}
          className={clsx(
            'px-3 py-1.5 rounded-full text-xs font-medium transition-colors border',
            filter === 'upcoming'
              ? 'bg-blue-500 border-blue-500 text-white'
              : 'bg-transparent border-white/10 text-white/60 hover:border-white/30 hover:text-white'
          )}
        >
          🗓 Upcoming
        </button>
        <button
          onClick={() => update('filter', filter === 'limited' ? null : 'limited')}
          className={clsx(
            'px-3 py-1.5 rounded-full text-xs font-medium transition-colors border',
            filter === 'limited'
              ? 'bg-amber-500 border-amber-500 text-black'
              : 'bg-transparent border-white/10 text-white/60 hover:border-white/30 hover:text-white'
          )}
        >
          ⭐ Limited
        </button>
      </div>

      {/* Genre + Publisher selects */}
      <div className="flex gap-2 flex-wrap">
        <select
          value={genre ?? ''}
          onChange={e => update('genre', e.target.value || null)}
          className="bg-[#16213e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white/70 focus:outline-none focus:border-[#e84393]/50"
        >
          <option value="">All Genres</option>
          {ALL_GENRES.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <select
          value={publisher ?? ''}
          onChange={e => update('publisher', e.target.value || null)}
          className="bg-[#16213e] border border-white/10 rounded-lg px-3 py-2 text-sm text-white/70 focus:outline-none focus:border-[#e84393]/50"
        >
          <option value="">All Publishers</option>
          {ALL_PUBLISHERS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>

        {hasFilters && (
          <button
            onClick={() => router.push('/browse')}
            className="flex items-center gap-1 px-3 py-2 text-sm text-white/50 hover:text-white border border-white/10 hover:border-white/30 rounded-lg transition-colors"
          >
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>
    </div>
  )
}
