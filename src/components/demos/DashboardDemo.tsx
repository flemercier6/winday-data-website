import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  LayoutGrid,
  Home,
  ListChecks,
  Wallet,
  Radar,
  Workflow,
  ChevronDown,
} from 'lucide-react'
import { AreaChart } from './AreaChart'
import { seededSeries } from '@/lib/chart'
import { cn } from '@/lib/cn'

type PlatformKey = 'all' | 'linkedin' | 'reddit' | 'google'

type Platform = {
  key: PlatformKey
  label: string
  dot: string
  color: string
  kpis: { spend: string; impressions: string; clicks: string; ctr: string; cpc: string; leads: string }
  seed: number
}

const PLATFORMS: Platform[] = [
  {
    key: 'all',
    label: 'All platforms',
    dot: '#26251e',
    color: '#3f7d5b',
    kpis: { spend: '$15,475', impressions: '245k', clicks: '9.8k', ctr: '4.01%', cpc: '$1.58', leads: '50' },
    seed: 3,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    dot: '#0a66c2',
    color: '#0a66c2',
    kpis: { spend: '$7,475', impressions: '76.0k', clicks: '3.0k', ctr: '3.98%', cpc: '$2.47', leads: '17' },
    seed: 7,
  },
  {
    key: 'reddit',
    label: 'Reddit',
    dot: '#ff4500',
    color: '#ff4500',
    kpis: { spend: '$2,140', impressions: '128k', clicks: '4.6k', ctr: '3.59%', cpc: '$0.46', leads: '9' },
    seed: 12,
  },
  {
    key: 'google',
    label: 'Google',
    dot: '#c9992a',
    color: '#b08442',
    kpis: { spend: '$5,860', impressions: '41.2k', clicks: '2.2k', ctr: '5.34%', cpc: '$2.66', leads: '24' },
    seed: 19,
  },
]

const KPI_LABELS: { key: keyof Platform['kpis']; label: string }[] = [
  { key: 'spend', label: 'Spend' },
  { key: 'impressions', label: 'Impressions' },
  { key: 'clicks', label: 'Clicks' },
  { key: 'ctr', label: 'CTR' },
  { key: 'cpc', label: 'CPC' },
  { key: 'leads', label: 'Leads' },
]

const NAV = [
  { icon: Home, label: 'Home' },
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: ListChecks, label: 'Tasks' },
  { icon: Wallet, label: 'Budget planner' },
  { icon: Radar, label: 'Competitive intel' },
  { icon: Workflow, label: 'Automations' },
]

export function DashboardDemo() {
  const [active, setActive] = useState<PlatformKey>('all')
  const platform = PLATFORMS.find((p) => p.key === active)!
  const series = seededSeries(platform.seed)

  return (
    <div className="flex h-full w-full min-w-[720px] text-ink">
      {/* Sidebar */}
      <aside className="hidden w-[184px] shrink-0 flex-col gap-1 border-r bg-surface/60 p-3 sm:flex">
        <div className="mb-2 flex items-center gap-2 rounded-lg px-2 py-1.5">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-ink text-[12px] font-semibold text-paper">
            L
          </span>
          <span className="text-[13px] font-semibold">Linkup</span>
          <ChevronDown className="ml-auto h-3.5 w-3.5 text-ink/40" />
        </div>
        {NAV.map((item) => (
          <div
            key={item.label}
            className={cn(
              'flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px]',
              item.active ? 'bg-ink/[0.06] font-medium text-ink' : 'text-ink/55',
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            {item.label}
          </div>
        ))}
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* header */}
        <div className="flex items-center justify-between gap-3 border-b px-5 py-3">
          <div>
            <div className="text-[15px] font-semibold">Dashboard</div>
            <div className="text-[12px] text-ink/45">Performance across your workspace</div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border bg-paper px-2.5 py-1.5 text-[12px] text-ink/55">
            <span>Jun 18 — Jul 17, 2026</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* platform tabs */}
        <div className="flex items-center gap-1.5 px-5 pt-4">
          {PLATFORMS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setActive(p.key)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all duration-200 cursor-pointer',
                active === p.key
                  ? 'border-ink/15 bg-ink text-paper shadow-sm'
                  : 'border-ink/10 bg-paper text-ink/70 hover:bg-ink/[0.04]',
              )}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: active === p.key ? p.dot : p.dot, opacity: active === p.key ? 1 : 0.85 }}
              />
              {p.label}
            </button>
          ))}
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-3 gap-2.5 px-5 pt-4 lg:grid-cols-6">
          {KPI_LABELS.map((k) => (
            <div key={k.key} className="rounded-xl border bg-paper px-3 py-2.5">
              <div className="text-[11px] uppercase tracking-wide text-ink/40">{k.label}</div>
              <div className="mt-1 h-6 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={platform.key + k.key}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[17px] font-semibold tabular-nums leading-6"
                  >
                    {platform.kpis[k.key]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {/* chart */}
        <div className="min-h-0 flex-1 px-5 pb-4 pt-4">
          <div className="flex h-full flex-col rounded-xl border bg-paper p-4">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[13px] font-medium">Daily performance</span>
              <span className="flex items-center gap-1.5 text-[12px] text-ink/45">
                <span className="h-2 w-2 rounded-full" style={{ background: platform.color }} />
                Spend
              </span>
            </div>
            <div className="min-h-[120px] flex-1">
              <AreaChart values={series} color={platform.color} className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
