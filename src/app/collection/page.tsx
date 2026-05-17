import Link from 'next/link'
import { BookmarkPlus } from 'lucide-react'

export default function CollectionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Collection</h1>
        <p className="text-white/40 text-sm mt-1">Games you own</p>
      </div>
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-white/30">
        <BookmarkPlus className="w-12 h-12" />
        <p className="text-lg font-medium">Your collection is empty</p>
        <p className="text-sm">Browse games and add them to your collection</p>
        <Link href="/browse" className="mt-2 px-5 py-2.5 bg-[#e84393] hover:bg-[#d63080] text-white rounded-lg font-medium text-sm transition-colors">
          Browse Games
        </Link>
      </div>
    </div>
  )
}
