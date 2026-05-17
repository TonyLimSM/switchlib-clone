import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

export default function PreordersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Pre-orders</h1>
        <p className="text-white/40 text-sm mt-1">Upcoming games you've pre-ordered</p>
      </div>
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-white/30">
        <ShoppingBag className="w-12 h-12" />
        <p className="text-lg font-medium">No pre-orders yet</p>
        <p className="text-sm">Track upcoming games you plan to pre-order</p>
        <Link href="/browse?filter=upcoming" className="mt-2 px-5 py-2.5 bg-[#e84393] hover:bg-[#d63080] text-white rounded-lg font-medium text-sm transition-colors">
          Browse Upcoming
        </Link>
      </div>
    </div>
  )
}
