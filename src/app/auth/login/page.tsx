import Link from 'next/link'
import { GamepadIcon } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-2xl font-bold">
            <GamepadIcon className="w-7 h-7 text-[#e84393]" />
            <span className="text-[#e84393]">Switch</span><span>Lib</span>
          </div>
          <h1 className="text-xl font-semibold">Welcome back</h1>
          <p className="text-white/40 text-sm">Sign in to your collection</p>
        </div>

        <form className="space-y-4 bg-[#16213e] border border-white/10 rounded-2xl p-6">
          <div className="space-y-1">
            <label className="text-sm text-white/60">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full bg-[#0f0f23] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#e84393]/50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-white/60">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-[#0f0f23] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#e84393]/50"
            />
          </div>
          <button type="submit" className="w-full py-2.5 bg-[#e84393] hover:bg-[#d63080] text-white font-semibold rounded-lg transition-colors text-sm">
            Sign in
          </button>
        </form>

        <p className="text-center text-sm text-white/40">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="text-[#e84393] hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
