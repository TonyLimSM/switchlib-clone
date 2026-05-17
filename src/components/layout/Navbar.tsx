'use client'

import Link from 'next/link'
import { useState } from 'react'
import { GamepadIcon, BookmarkIcon, Heart, ShoppingBag, ChevronDown, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [browseOpen, setBrowseOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="bg-[#1a1a2e] border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center h-14 gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-white shrink-0">
          <GamepadIcon className="w-5 h-5 text-[#e84393]" />
          <span className="text-[#e84393]">Switch</span>
          <span>Lib</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          <Link href="/collection" className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            <BookmarkIcon className="w-4 h-4" /> Collection
          </Link>
          <Link href="/wishlist" className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            <Heart className="w-4 h-4" /> Wishlist
          </Link>
          <Link href="/preorders" className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            <ShoppingBag className="w-4 h-4" /> Pre-orders
          </Link>

          {/* Browse dropdown */}
          <div className="relative">
            <button
              onClick={() => setBrowseOpen(!browseOpen)}
              className="flex items-center gap-1 px-3 py-1.5 rounded text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              Browse <ChevronDown className="w-3 h-3" />
            </button>
            {browseOpen && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-[#16213e] border border-white/10 rounded-lg shadow-xl overflow-hidden">
                <div className="p-2 text-xs text-white/40 font-medium px-3 pt-3">By Region</div>
                {[['North America', 'na'], ['Europe', 'eu'], ['Japan', 'jp'], ['Asia', 'as']].map(([label, code]) => (
                  <Link key={code} href={`/browse?region=${code}`} onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">
                    <RegionFlag region={code} /> {label}
                  </Link>
                ))}
                <div className="border-t border-white/10 mt-1 p-2 text-xs text-white/40 font-medium px-3 pt-3">By Category</div>
                <Link href="/browse?filter=upcoming" onClick={() => setBrowseOpen(false)}
                  className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">Upcoming</Link>
                <Link href="/browse?filter=limited" onClick={() => setBrowseOpen(false)}
                  className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">Limited Run</Link>
                <Link href="/browse" onClick={() => setBrowseOpen(false)}
                  className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors">All Games</Link>
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 ml-auto">
          <Link href="/auth/login" className="px-3 py-1.5 text-sm text-white/70 hover:text-white transition-colors">Log in</Link>
          <Link href="/auth/signup" className="px-3 py-1.5 text-sm bg-[#e84393] hover:bg-[#d63080] text-white rounded-md transition-colors font-medium">Sign up</Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden ml-auto text-white/70">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#16213e] border-t border-white/10 px-4 py-3 flex flex-col gap-2">
          {[['/', 'Home'], ['/collection', 'Collection'], ['/wishlist', 'Wishlist'], ['/preorders', 'Pre-orders'], ['/browse', 'Browse All']].map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setMobileOpen(false)}
              className="py-2 text-sm text-white/70 hover:text-white transition-colors border-b border-white/5">
              {label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            <Link href="/auth/login" className="flex-1 text-center py-2 text-sm border border-white/20 rounded text-white/70">Log in</Link>
            <Link href="/auth/signup" className="flex-1 text-center py-2 text-sm bg-[#e84393] text-white rounded font-medium">Sign up</Link>
          </div>
        </div>
      )}
    </nav>
  )
}

function RegionFlag({ region }: { region: string }) {
  const flags: Record<string, string> = { na: '🇺🇸', eu: '🇪🇺', jp: '🇯🇵', as: '🌏' }
  return <span>{flags[region] ?? '🌐'}</span>
}
