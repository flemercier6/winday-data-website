import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

type Platform = { key: string; name: string; dot: string; accounts: number }

const PLATFORMS: Platform[] = [
  { key: 'linkedin', name: 'LinkedIn Ads', dot: '#0a66c2', accounts: 4 },
  { key: 'google', name: 'Google Ads', dot: '#c9992a', accounts: 3 },
  { key: 'reddit', name: 'Reddit Ads', dot: '#ff4500', accounts: 2 },
  { key: 'meta', name: 'Meta', dot: '#3b6bd6', accounts: 5 },
  { key: 'tiktok', name: 'TikTok Ads', dot: '#111111', accounts: 1 },
  { key: 'microsoft', name: 'Microsoft Ads', dot: '#3f7d5b', accounts: 2 },
]

export function ConnectDemo() {
  const [connected, setConnected] = useState<Record<string, boolean>>({
    linkedin: true,
    google: true,
    reddit: true,
    meta: false,
    tiktok: false,
    microsoft: false,
  })

  const toggle = (k: string) => setConnected((c) => ({ ...c, [k]: !c[k] }))
  const platformCount = Object.values(connected).filter(Boolean).length
  const accountCount = PLATFORMS.filter((p) => connected[p.key]).reduce((s, p) => s + p.accounts, 0)

  return (
    <div className="p-5 sm:p-6">
      {/* summary bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-surface/70 px-4 py-3">
        <div className="flex items-center gap-2 text-[14px]">
          <span className="flex h-2 w-2">
            <span className="h-2 w-2 animate-pulseDot rounded-full bg-accent" />
          </span>
          <span className="font-medium text-ink">Syncing live</span>
        </div>
        <div className="flex items-center gap-5 text-[14px] tabular-nums">
          <span className="text-ink/60">
            <span className="font-semibold text-ink">{platformCount}</span> platforms
          </span>
          <span className="text-ink/60">
            <span className="font-semibold text-ink">{accountCount}</span> ad accounts
          </span>
        </div>
      </div>

      {/* platform grid */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORMS.map((p) => {
          const on = connected[p.key]
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => toggle(p.key)}
              className={cn(
                'group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer',
                on ? 'border-ink/15 bg-paper shadow-soft' : 'border-dashed border-ink/15 bg-transparent hover:bg-paper/60',
              )}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="grid h-8 w-8 place-items-center rounded-lg text-[13px] font-semibold text-white"
                  style={{ background: p.dot }}
                >
                  {p.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-[14px] font-medium text-ink">{p.name}</span>
                  <span className="block text-[12px] text-ink/45">{p.accounts} accounts</span>
                </span>
              </span>
              <motion.span
                key={String(on)}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  'grid h-6 w-6 place-items-center rounded-full',
                  on ? 'bg-accent text-white' : 'border border-ink/20 text-ink/40',
                )}
              >
                {on ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </motion.span>
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-center text-[13px] text-ink/45">
        Click a platform to connect or pause it — the workspace re-syncs instantly.
      </p>
    </div>
  )
}
