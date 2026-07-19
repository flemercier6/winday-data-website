import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Home,
  LayoutGrid,
  ListChecks,
  Wallet,
  Radar,
  Bell,
  ChevronDown,
  Calendar,
  ArrowUpRight,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Check,
  PanelLeft,
  DollarSign,
  Eye,
  MousePointerClick,
  Percent,
  Coins,
  UserPlus,
} from 'lucide-react'
import { AreaChart } from './AreaChart'
import { seededSeries } from '@/lib/chart'
import { cn } from '@/lib/cn'
import { LinkedInLogo, RedditLogo, GoogleLogo } from '@/components/ui/logos'

type PlatformKey = 'linkedin' | 'reddit' | 'google'
type MetricKey = 'spend' | 'impressions' | 'clicks' | 'ctr' | 'cpc' | 'leads'
type Kpi = { value: string; delta: string; up: boolean }

type Platform = {
  key: PlatformKey
  label: string
  count: number
  color: string
  Logo: (p: { size?: number; className?: string }) => JSX.Element
  seed: number
  kpis: Record<MetricKey, Kpi>
}

const PLATFORMS: Platform[] = [
  {
    key: 'linkedin',
    label: 'LinkedIn',
    count: 1,
    color: '#0a66c2',
    Logo: LinkedInLogo,
    seed: 7,
    kpis: {
      spend: { value: '$7,475', delta: '+8.2%', up: true },
      impressions: { value: '76.0k', delta: '+12.4%', up: true },
      clicks: { value: '3.0k', delta: '+6.1%', up: true },
      ctr: { value: '3.98%', delta: '+2.3%', up: true },
      cpc: { value: '$2.47', delta: '-3.5%', up: true },
      leads: { value: '17', delta: '+21%', up: true },
    },
  },
  {
    key: 'reddit',
    label: 'Reddit',
    count: 1,
    color: '#ff4500',
    Logo: RedditLogo,
    seed: 13,
    kpis: {
      spend: { value: '$2,140', delta: '+5.0%', up: true },
      impressions: { value: '128k', delta: '+18.2%', up: true },
      clicks: { value: '4.6k', delta: '+9.4%', up: true },
      ctr: { value: '3.59%', delta: '+1.1%', up: true },
      cpc: { value: '$0.46', delta: '-6.2%', up: true },
      leads: { value: '9', delta: '+12.5%', up: true },
    },
  },
  {
    key: 'google',
    label: 'Google',
    count: 1,
    color: '#4285f4',
    Logo: GoogleLogo,
    seed: 21,
    kpis: {
      spend: { value: '$5,860', delta: '+3.1%', up: true },
      impressions: { value: '41.2k', delta: '+7.7%', up: true },
      clicks: { value: '2.2k', delta: '+4.2%', up: true },
      ctr: { value: '5.34%', delta: '+3.9%', up: true },
      cpc: { value: '$2.66', delta: '+1.8%', up: false },
      leads: { value: '24', delta: '+15%', up: true },
    },
  },
]

const METRICS: { key: MetricKey; label: string; icon: typeof DollarSign; ticks: string[] }[] = [
  { key: 'spend', label: 'Spend', icon: DollarSign, ticks: ['$600', '$450', '$300', '$150', '$0'] },
  { key: 'impressions', label: 'Impressions', icon: Eye, ticks: ['6k', '4.5k', '3k', '1.5k', '0'] },
  { key: 'clicks', label: 'Clicks', icon: MousePointerClick, ticks: ['240', '180', '120', '60', '0'] },
  { key: 'ctr', label: 'CTR', icon: Percent, ticks: ['6%', '4.5%', '3%', '1.5%', '0'] },
  { key: 'cpc', label: 'CPC', icon: Coins, ticks: ['$4', '$3', '$2', '$1', '$0'] },
  { key: 'leads', label: 'Leads', icon: UserPlus, ticks: ['4', '3', '2', '1', '0'] },
]

const X_LABELS = ['Jun 18', 'Jun 22', 'Jun 26', 'Jun 30', 'Jul 4', 'Jul 8', 'Jul 12', 'Jul 18']

const CAMPAIGNS: Record<PlatformKey, { name: string; status: 'Active' | 'Paused'; spend: string; leads: string }[]> = {
  linkedin: [
    { name: 'Retargeting · Website visitors', status: 'Active', spend: '$3,120', leads: '8' },
    { name: 'ABM · Tier-1 accounts', status: 'Active', spend: '$2,540', leads: '6' },
    { name: 'Thought Leader · Founder', status: 'Active', spend: '$1,815', leads: '3' },
  ],
  reddit: [{ name: 'Prospecting · Lookalikes', status: 'Active', spend: '$2,140', leads: '9' }],
  google: [
    { name: 'Brand · Search', status: 'Active', spend: '$3,980', leads: '16' },
    { name: 'Competitor · Conquesting', status: 'Paused', spend: '$1,880', leads: '8' },
  ],
}

const NAV_TOP = [
  { icon: Home, label: 'Home' },
  { icon: LayoutGrid, label: 'Overview' },
]
const NAV_WORKSPACE = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: ListChecks, label: 'Tasks' },
  { icon: Wallet, label: 'Budget planning' },
  { icon: Radar, label: 'Competitive Intel.' },
  { icon: Bell, label: 'Notifications' },
]

const GOOD = '#3f7d5b'
const BAD = '#b4432f'

export function DashboardDemo() {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>('linkedin')
  const [activeMetric, setActiveMetric] = useState<MetricKey>('spend')
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const platform = PLATFORMS.find((p) => p.key === activePlatform)!
  const metric = METRICS.find((m) => m.key === activeMetric)!
  const metricIndex = METRICS.findIndex((m) => m.key === activeMetric)
  const series = seededSeries(platform.seed + metricIndex * 5)
  const rows = CAMPAIGNS[activePlatform]

  const toggleRow = (name: string) =>
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(name) ? next.delete(name) : next.add(name)
      return next
    })

  return (
    <div className="flex h-full w-full min-w-[900px] text-[12px] text-ink">
      {/* ───────────────────────── Sidebar ───────────────────────── */}
      <aside className="flex w-[190px] shrink-0 flex-col gap-0.5 border-r bg-surface/50 p-2.5">
        <div className="mb-1.5 flex items-center gap-2 rounded-lg px-1.5 py-1.5">
          <span
            className="grid h-6 w-6 place-items-center rounded-md text-[11px] font-semibold text-paper"
            style={{ background: 'linear-gradient(135deg,#3f7d5b,#b08442)' }}
          >
            A
          </span>
          <span className="text-[13px] font-semibold">Aster</span>
          <ChevronDown className="ml-auto h-3.5 w-3.5 text-ink/35" />
          <PanelLeft className="h-3.5 w-3.5 text-ink/30" strokeWidth={1.75} />
        </div>

        {NAV_TOP.map((item) => (
          <SideItem key={item.label} icon={item.icon} label={item.label} />
        ))}

        <div className="px-2 pb-1 pt-3 text-[10px] font-medium uppercase tracking-[0.12em] text-ink/35">
          Workspace
        </div>
        {NAV_WORKSPACE.map((item) => (
          <SideItem key={item.label} icon={item.icon} label={item.label} active={item.active} />
        ))}
      </aside>

      {/* ───────────────────────── Main ───────────────────────── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* header */}
        <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-4">
          <div>
            <div className="text-[15px] font-semibold leading-tight">Dashboard</div>
            <div className="mt-0.5 text-[11.5px] text-ink/45">
              Overview of the campaigns assigned to this workspace.
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border bg-paper px-2.5 py-1.5 text-[11.5px] text-ink/60">
              <Calendar className="h-3.5 w-3.5 text-ink/40" strokeWidth={1.75} />
              Jun 18, 2026 → Jul 17, 2026
            </span>
            <button className="inline-flex items-center gap-1 rounded-lg border bg-paper px-2.5 py-1.5 text-[11.5px] font-medium text-ink/70 transition-colors hover:bg-ink/[0.04]">
              Ad accounts
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* platform tabs */}
        <div className="flex items-center gap-1.5 px-5">
          {PLATFORMS.map((p) => {
            const on = activePlatform === p.key
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => setActivePlatform(p.key)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[12px] font-medium transition-all duration-200',
                  on
                    ? 'border-ink/15 bg-paper text-ink shadow-soft'
                    : 'border-transparent text-ink/55 hover:bg-ink/[0.04]',
                )}
              >
                <p.Logo size={15} />
                {p.label}
                <span
                  className={cn(
                    'ml-0.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-semibold',
                    on ? 'bg-ink/[0.08] text-ink/70' : 'bg-ink/[0.05] text-ink/45',
                  )}
                >
                  {p.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* sub-tabs + sync */}
        <div className="mt-3 flex items-center justify-between border-b px-5">
          <div className="flex items-center gap-4 text-[12.5px]">
            {['Performance', 'Leads', 'Companies'].map((t, i) => (
              <span
                key={t}
                className={cn(
                  'relative pb-2',
                  i === 0 ? 'font-medium text-ink' : 'text-ink/45',
                )}
              >
                {t}
                {i === 0 && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-ink" />}
              </span>
            ))}
          </div>
          <button className="mb-1.5 inline-flex items-center gap-1.5 rounded-lg border bg-paper px-2.5 py-1.5 text-[11.5px] font-medium text-ink/70 transition-colors hover:bg-ink/[0.04]">
            <RefreshCw className="h-3.5 w-3.5 text-ink/45" strokeWidth={1.75} />
            Sync {platform.label}
          </button>
        </div>

        {/* KPI cards — click to drive the chart */}
        <div className="grid grid-cols-6 gap-2 px-5 pt-3.5">
          {METRICS.map((m) => {
            const kpi = platform.kpis[m.key]
            const on = activeMetric === m.key
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setActiveMetric(m.key)}
                className={cn(
                  'group relative flex flex-col items-start rounded-xl border bg-paper px-2.5 py-2 text-left transition-all duration-200',
                  on ? 'shadow-soft' : 'hover:bg-ink/[0.015]',
                )}
                style={on ? { borderColor: platform.color, boxShadow: `inset 0 0 0 1px ${platform.color}` } : undefined}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-ink/40">
                    {m.label}
                  </span>
                  <m.icon
                    className="h-3.5 w-3.5 transition-colors"
                    strokeWidth={1.75}
                    style={{ color: on ? platform.color : 'rgba(38,37,30,0.30)' }}
                  />
                </div>
                <div className="mt-1 h-[22px] overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={platform.key + m.key}
                      initial={{ y: 9, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -9, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[17px] font-semibold leading-[22px] tabular-nums"
                    >
                      {kpi.value}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <span
                  className="mt-0.5 inline-flex items-center gap-0.5 text-[10.5px] font-medium tabular-nums"
                  style={{ color: kpi.up ? GOOD : BAD }}
                >
                  {kpi.up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                  {kpi.delta}
                  <span className="font-normal text-ink/35"> vs prev.</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* chart */}
        <div className="px-5 pt-3">
          <div className="rounded-xl border bg-paper p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12.5px] font-medium">Daily {metric.label.toLowerCase()}</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-ink/45">
                <span className="h-2 w-2 rounded-full" style={{ background: platform.color }} />
                {metric.label}
              </span>
            </div>
            <div className="flex gap-2.5">
              {/* y axis */}
              <div className="flex h-[132px] w-9 shrink-0 flex-col justify-between py-0.5 text-right text-[9.5px] tabular-nums text-ink/35">
                {metric.ticks.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <AreaChart values={series} color={platform.color} className="h-[132px] w-full" />
                <div className="mt-1.5 flex justify-between text-[9.5px] tabular-nums text-ink/35">
                  {X_LABELS.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* campaign explorer */}
        <div className="px-5 pb-4 pt-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12.5px] font-medium">Campaign explorer</div>
              <div className="text-[10.5px] text-ink/40">Check rows to filter the KPIs and chart.</div>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative h-4 w-7 rounded-full bg-ink/80">
                  <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-paper" />
                </span>
                With spend
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border bg-paper px-2 py-1">
                All statuses
                <ChevronDown className="h-3 w-3 text-ink/40" />
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-4 border-b text-[11.5px]">
            <span className="relative pb-1.5 font-medium text-ink">
              Campaigns ({rows.length})
              <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-ink" />
            </span>
            <span className="pb-1.5 text-ink/40">Ad sets (10)</span>
            <span className="pb-1.5 text-ink/40">Ads (28)</span>
          </div>

          <div className="mt-1">
            {rows.map((c) => {
              const on = checked.has(c.name)
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleRow(c.name)}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-left transition-colors',
                    on ? 'bg-ink/[0.04]' : 'hover:bg-ink/[0.025]',
                  )}
                >
                  <span
                    className={cn(
                      'grid h-4 w-4 shrink-0 place-items-center rounded border',
                      on ? 'border-ink bg-ink text-paper' : 'border-ink/25',
                    )}
                  >
                    {on && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <platform.Logo size={14} />
                  <span className="min-w-0 flex-1 truncate text-[12px] font-medium">{c.name}</span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium',
                      c.status === 'Active' ? 'bg-[#3f7d5b]/10 text-[#3f7d5b]' : 'bg-ink/[0.06] text-ink/45',
                    )}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: c.status === 'Active' ? GOOD : 'rgba(38,37,30,0.35)' }}
                    />
                    {c.status}
                  </span>
                  <span className="w-16 shrink-0 text-right text-[12px] tabular-nums">{c.spend}</span>
                  <span className="w-10 shrink-0 text-right text-[12px] tabular-nums text-ink/60">{c.leads}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function SideItem({
  icon: Icon,
  label,
  active,
}: {
  icon: typeof Home
  label: string
  active?: boolean
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[12.5px]',
        active ? 'bg-ink/[0.06] font-medium text-ink' : 'text-ink/55',
      )}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      {label}
    </div>
  )
}
