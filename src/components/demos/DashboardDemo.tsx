import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Home,
  Activity,
  Bell,
  Sparkles,
  LayoutDashboard,
  Building2,
  CheckCheck,
  Wallet,
  Telescope,
  ChevronDown,
  PanelLeft,
  Calendar,
  ArrowUpRight,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Check,
  DollarSign,
  Eye,
  MousePointerClick,
  Percent,
  Coins,
  UserPlus,
} from 'lucide-react'
import { AreaChart } from './AreaChart'
import { seededSeries } from '@/lib/chart'
import { LinkedInLogo, RedditLogo, GoogleLogo } from '@/components/ui/logos'

/* Real data.winday.app palette (light) */
const C = {
  bg: '#FAF9F5', // sand50 — surfaces + cards (never white)
  sidebar: '#FAF9F5',
  active: '#F0EEE9', // sand150 — active nav / hover
  text: '#1F1E1D', // sand950
  muted: '#6E6D66', // sand600
  faint: '#9B9A93', // sand500
  border: '#E8E6E0', // sand200
  borderStrong: '#D6D3CB', // sand300
  brand: '#3670B2', // blue600
  success: '#4E7358', // sage600
  danger: '#B4553F', // clay600
}

type PlatformKey = 'linkedin' | 'reddit' | 'google'
type MetricKey = 'spend' | 'impressions' | 'clicks' | 'ctr' | 'cpc' | 'leads'
type Kpi = { value: string; delta: number }

type Metric = {
  key: MetricKey
  label: string
  icon: typeof DollarSign
  color: string
  invert?: boolean
  ticks: string[]
}

/* Per-metric colours mirror the real PerformanceChart METRIC_META (chart-1..6) */
const METRICS: Metric[] = [
  { key: 'spend', label: 'Spend', icon: DollarSign, color: '#3670B2', ticks: ['$600', '$450', '$300', '$150', '$0'] },
  { key: 'impressions', label: 'Impressions', icon: Eye, color: '#7C4A6B', ticks: ['6k', '4.5k', '3k', '1.5k', '0'] },
  { key: 'clicks', label: 'Clicks', icon: MousePointerClick, color: '#B5893C', ticks: ['240', '180', '120', '60', '0'] },
  { key: 'ctr', label: 'CTR', icon: Percent, color: '#4E7358', ticks: ['6%', '4.5%', '3%', '1.5%', '0'] },
  { key: 'cpc', label: 'CPC', icon: Coins, color: '#B4553F', invert: true, ticks: ['$4', '$3', '$2', '$1', '$0'] },
  { key: 'leads', label: 'Leads', icon: UserPlus, color: '#5B6B7C', ticks: ['4', '3', '2', '1', '0'] },
]

type Platform = {
  key: PlatformKey
  label: string
  count: number
  Logo: (p: { size?: number; className?: string }) => JSX.Element
  seed: number
  kpis: Record<MetricKey, Kpi>
}

const PLATFORMS: Platform[] = [
  {
    key: 'linkedin',
    label: 'LinkedIn',
    count: 1,
    Logo: LinkedInLogo,
    seed: 7,
    kpis: {
      spend: { value: '$7,475', delta: 8.2 },
      impressions: { value: '76.0k', delta: 12.4 },
      clicks: { value: '3.0k', delta: 6.1 },
      ctr: { value: '3.98%', delta: 2.3 },
      cpc: { value: '$2.47', delta: -3.5 },
      leads: { value: '17', delta: 21 },
    },
  },
  {
    key: 'reddit',
    label: 'Reddit',
    count: 1,
    Logo: RedditLogo,
    seed: 13,
    kpis: {
      spend: { value: '$2,140', delta: 5.0 },
      impressions: { value: '128k', delta: 18.2 },
      clicks: { value: '4.6k', delta: 9.4 },
      ctr: { value: '3.59%', delta: 1.1 },
      cpc: { value: '$0.46', delta: -6.2 },
      leads: { value: '9', delta: 12.5 },
    },
  },
  {
    key: 'google',
    label: 'Google',
    count: 1,
    Logo: GoogleLogo,
    seed: 21,
    kpis: {
      spend: { value: '$5,860', delta: 3.1 },
      impressions: { value: '41.2k', delta: 7.7 },
      clicks: { value: '2.2k', delta: 4.2 },
      ctr: { value: '5.34%', delta: 3.9 },
      cpc: { value: '$2.66', delta: 1.8 },
      leads: { value: '24', delta: 15 },
    },
  },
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
    <div
      className="flex h-full w-full"
      style={{ background: C.bg, color: C.text, fontFamily: '"Instrument Sans Variable", ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* ───────────────────────── Sidebar ───────────────────────── */}
      <aside
        className="flex w-[212px] shrink-0 flex-col gap-0.5 p-3"
        style={{ borderRight: `1px solid ${C.border}` }}
      >
        {/* workspace switcher */}
        <div className="mb-1 flex items-center gap-2 rounded-lg px-1.5 py-1.5" style={{ borderBottom: `1px solid ${C.border}` }}>
          <span
            className="grid h-7 w-7 place-items-center rounded-lg text-[12px] font-semibold text-white"
            style={{ background: 'linear-gradient(135deg,#3670B2,#7C4A6B)' }}
          >
            A
          </span>
          <span className="text-[14px] font-semibold">Aster</span>
          <ChevronDown className="ml-auto h-4 w-4" style={{ color: C.faint }} />
          <PanelLeft className="h-4 w-4" style={{ color: C.faint }} strokeWidth={1.75} />
        </div>

        {/* Notion-style tabs: Home / Executions / Signals */}
        <div className="flex items-center gap-1 px-1 py-1.5">
          <span
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[12px] font-medium"
            style={{ background: C.active, color: C.text }}
          >
            <Home className="h-4 w-4" /> Home
          </span>
          <span className="grid h-7 w-7 place-items-center rounded-md" style={{ color: C.muted }}>
            <Activity className="h-4 w-4" />
          </span>
          <span className="relative grid h-7 w-7 place-items-center rounded-md" style={{ color: C.muted }}>
            <Bell className="h-4 w-4" />
            <span
              className="absolute -right-0.5 -top-0.5 grid h-3.5 min-w-3.5 place-items-center rounded-full px-0.5 text-[9px] font-semibold text-white"
              style={{ background: C.brand }}
            >
              3
            </span>
          </span>
        </div>

        <SideItem icon={Sparkles} label="Overview" />

        <SideLabel>Workspace</SideLabel>
        <SideItem icon={LayoutDashboard} label="Dashboard" active />
        <SideItem icon={Building2} label="ABM movements" />
        <SideItem icon={CheckCheck} label="Tasks" />
        <SideItem icon={Wallet} label="Budget planning" />

        <SideLabel>Insights</SideLabel>
        <SideItem icon={Telescope} label="Competitive Intel." />
      </aside>

      {/* ───────────────────────── Main ───────────────────────── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* header */}
        <div className="flex items-start justify-between gap-3 px-6 pb-3 pt-4">
          <div>
            <div className="text-[18px] font-semibold leading-tight">Dashboard</div>
            <div className="mt-0.5 text-[12px]" style={{ color: C.muted }}>
              Overview of the campaigns assigned to this workspace.
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px]"
              style={{ border: `1px solid ${C.border}`, color: C.muted }}
            >
              <Calendar className="h-3.5 w-3.5" style={{ color: C.faint }} strokeWidth={1.75} />
              Jun 18, 2026 → Jul 17, 2026
            </span>
            <button
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-colors"
              style={{ border: `1px solid ${C.border}`, color: C.text }}
            >
              Ad accounts
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* platform tabs */}
        <div className="flex items-center gap-1.5 px-6">
          {PLATFORMS.map((p) => {
            const on = activePlatform === p.key
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => setActivePlatform(p.key)}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200"
                style={
                  on
                    ? { background: C.bg, border: `1px solid ${C.borderStrong}`, color: C.text, boxShadow: '0 1px 2px rgba(31,30,29,0.06)' }
                    : { background: 'transparent', border: '1px solid transparent', color: C.muted }
                }
              >
                <p.Logo size={15} />
                {p.label}
                <span
                  className="ml-0.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-semibold"
                  style={{ background: C.active, color: C.muted }}
                >
                  {p.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* sub-tabs + sync */}
        <div className="mt-3 flex items-center justify-between px-6" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-5 text-[13px]">
            {['Performance', 'Leads'].map((t, i) => (
              <span key={t} className="relative pb-2" style={{ color: i === 0 ? C.text : C.muted, fontWeight: i === 0 ? 600 : 400 }}>
                {t}
                {i === 0 && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full" style={{ background: C.text }} />}
              </span>
            ))}
          </div>
          <button
            className="mb-1.5 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-colors"
            style={{ border: `1px solid ${C.border}`, color: C.text }}
          >
            <RefreshCw className="h-3.5 w-3.5" style={{ color: C.faint }} strokeWidth={1.75} />
            Sync {platform.label}
          </button>
        </div>

        {/* KPI cards — click to drive the chart */}
        <div className="grid grid-cols-6 gap-2.5 px-6 pt-4">
          {METRICS.map((m) => {
            const kpi = platform.kpis[m.key]
            const on = activeMetric === m.key
            const good = m.invert ? kpi.delta < 0 : kpi.delta > 0
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setActiveMetric(m.key)}
                className="flex flex-col items-start rounded-xl p-3 text-left transition-all duration-200"
                style={
                  on
                    ? { background: C.bg, border: '1px solid transparent', boxShadow: `0 0 0 2px ${m.color}` }
                    : { background: C.bg, border: `1px solid ${C.border}` }
                }
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wide" style={{ color: C.muted }}>
                    {m.label}
                  </span>
                  <m.icon className="h-4 w-4" strokeWidth={1.75} style={{ color: on ? m.color : C.faint }} />
                </div>
                <div className="mt-2 h-[28px] overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={platform.key + m.key}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[24px] font-medium leading-[28px] tracking-[-0.01em] tabular-nums"
                    >
                      {kpi.value}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <span
                  className="mt-1 inline-flex items-center gap-1 text-[11px] tabular-nums"
                  style={{ color: good ? C.success : C.danger }}
                >
                  {kpi.delta > 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                  {Math.abs(kpi.delta).toFixed(1)}%
                  <span style={{ color: C.faint }}>vs prev.</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* chart */}
        <div className="flex min-h-0 flex-1 px-6 pt-3">
          <div className="flex w-full flex-col rounded-xl p-4" style={{ border: `1px solid ${C.border}`, background: C.bg }}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[13px] font-medium">Daily {metric.label.toLowerCase()}</span>
              <span className="inline-flex items-center gap-1.5 text-[12px]" style={{ color: C.muted }}>
                <span className="h-2 w-2 rounded-full" style={{ background: metric.color }} />
                {metric.label}
              </span>
            </div>
            <div className="flex min-h-0 flex-1 gap-2.5">
              <div className="flex w-9 shrink-0 flex-col justify-between py-0.5 text-right text-[10px] tabular-nums" style={{ color: C.faint }}>
                {metric.ticks.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <AreaChart values={series} color={metric.color} className="min-h-0 w-full flex-1" />
                <div className="mt-1.5 flex justify-between text-[10px] tabular-nums" style={{ color: C.faint }}>
                  {X_LABELS.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* campaign explorer */}
        <div className="px-6 pb-4 pt-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[13px] font-medium">Campaign explorer</div>
              <div className="text-[11px]" style={{ color: C.muted }}>
                Check rows to filter the KPIs and chart.
              </div>
            </div>
            <div className="flex items-center gap-2 text-[12px]" style={{ color: C.muted }}>
              <span className="inline-flex items-center gap-1.5">
                <span className="relative h-4 w-7 rounded-full" style={{ background: C.text }}>
                  <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full" style={{ background: C.bg }} />
                </span>
                With spend
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1" style={{ border: `1px solid ${C.border}` }}>
                All statuses
                <ChevronDown className="h-3 w-3" style={{ color: C.faint }} />
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center gap-5 text-[12px]" style={{ borderBottom: `1px solid ${C.border}` }}>
            <span className="relative pb-1.5 font-semibold">
              Campaigns ({rows.length})
              <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full" style={{ background: C.text }} />
            </span>
            <span className="pb-1.5" style={{ color: C.muted }}>Ad sets (10)</span>
            <span className="pb-1.5" style={{ color: C.muted }}>Ads (28)</span>
          </div>

          <div className="mt-1">
            {rows.map((c) => {
              const on = checked.has(c.name)
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => toggleRow(c.name)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-left transition-colors"
                  style={{ background: on ? C.active : 'transparent' }}
                >
                  <span
                    className="grid h-4 w-4 shrink-0 place-items-center rounded"
                    style={on ? { background: C.text, color: C.bg } : { border: `1.5px solid ${C.borderStrong}` }}
                  >
                    {on && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <platform.Logo size={14} />
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{c.name}</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium"
                    style={
                      c.status === 'Active'
                        ? { background: 'rgba(78,115,88,0.12)', color: C.success }
                        : { background: C.active, color: C.muted }
                    }
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.status === 'Active' ? C.success : C.faint }} />
                    {c.status}
                  </span>
                  <span className="w-16 shrink-0 text-right text-[13px] tabular-nums">{c.spend}</span>
                  <span className="w-10 shrink-0 text-right text-[13px] tabular-nums" style={{ color: C.muted }}>
                    {c.leads}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function SideLabel({ children }: { children: ReactNode }) {
  return (
    <div className="px-2 pb-1 pt-3 text-[11px] font-medium uppercase tracking-[0.1em]" style={{ color: C.faint }}>
      {children}
    </div>
  )
}

function SideItem({ icon: Icon, label, active }: { icon: typeof Home; label: string; active?: boolean }) {
  return (
    <div
      className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[14px]"
      style={active ? { background: C.active, color: C.text, fontWeight: 500 } : { color: C.muted }}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      {label}
    </div>
  )
}
