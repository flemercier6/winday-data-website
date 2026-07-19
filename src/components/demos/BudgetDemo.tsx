import { useState } from 'react'
import { ChevronLeft, ChevronRight, SlidersHorizontal, Pencil } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Mirrors the real Winday "Budget planner" page: a yearly plan shown as
 * quarter cards of month budgets (Cards view) or a monthly bar chart (Chart
 * view). Month cards carry the "Now" badge + Per-platform / Actual tags,
 * exactly like the app.
 */

type Month = {
  name: string
  total: number
  perPlatform?: { linkedin: number; google: number; reddit: number }
  derived?: boolean // past month, showing real spend
  current?: boolean
}

const PLATFORM_COLORS = { linkedin: '#0A66C2', google: '#EA8C22', reddit: '#FF4500' }

const MONTHS: Month[] = [
  { name: 'Jan', total: 9800, derived: true },
  { name: 'Feb', total: 10200, derived: true },
  { name: 'Mar', total: 11000, perPlatform: { linkedin: 6000, google: 3200, reddit: 1800 } },
  { name: 'Apr', total: 12000, perPlatform: { linkedin: 6600, google: 3400, reddit: 2000 } },
  { name: 'May', total: 12500 },
  { name: 'Jun', total: 13000, perPlatform: { linkedin: 7000, google: 3800, reddit: 2200 } },
  { name: 'Jul', total: 13500, current: true, perPlatform: { linkedin: 7400, google: 3900, reddit: 2200 } },
  { name: 'Aug', total: 12000 },
  { name: 'Sep', total: 12800, perPlatform: { linkedin: 7000, google: 3600, reddit: 2200 } },
  { name: 'Oct', total: 14000, perPlatform: { linkedin: 7800, google: 4000, reddit: 2200 } },
  { name: 'Nov', total: 15500, perPlatform: { linkedin: 8600, google: 4400, reddit: 2500 } },
  { name: 'Dec', total: 12200 },
]

const QUARTERS = [0, 1, 2, 3].map((q) => ({
  label: `Q${q + 1}`,
  months: [q * 3, q * 3 + 1, q * 3 + 2],
}))

const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
const annualTotal = MONTHS.reduce((s, m) => s + m.total, 0)
const maxMonth = Math.max(...MONTHS.map((m) => m.total))

function MonthCard({
  m,
  selected,
  onClick,
}: {
  m: Month
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group relative rounded-lg border bg-paper p-2.5 text-left transition-colors duration-200 cursor-pointer hover:border-ink/30',
        m.current ? 'border-ink/50' : selected ? 'border-accent' : 'border-ink/10',
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-ink/55">
          {m.name}
          {m.current && (
            <span className="ml-1 rounded-full bg-ink/10 px-1 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-ink">
              Now
            </span>
          )}
        </span>
        <Pencil className="h-3 w-3 text-ink/40 opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      <div className={cn('mt-1.5 text-[13px] font-semibold', m.derived ? 'text-ink/50' : 'text-ink')}>
        {money(m.total)}
      </div>
      <div className="mt-1 flex flex-wrap gap-1">
        {m.derived ? (
          <span className="inline-flex items-center rounded-full bg-ink/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-ink/50">
            Actual
          </span>
        ) : (
          m.perPlatform && (
            <span className="inline-flex items-center rounded-full border border-ink/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-ink/50">
              Per platform
            </span>
          )
        )}
      </div>
    </button>
  )
}

function BarChart() {
  return (
    <div className="rounded-xl border bg-paper p-4">
      <div className="flex h-[210px] items-end gap-1.5">
        {MONTHS.map((m) => (
          <div key={m.name} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full flex-1 items-end">
              <div
                className={cn(
                  'w-full overflow-hidden rounded-t-[3px] transition-all',
                  m.current ? 'bg-ink' : m.derived ? 'bg-ink/25' : 'bg-accent/70',
                )}
                style={{ height: `${(m.total / maxMonth) * 100}%` }}
                title={`${m.name} · ${money(m.total)}`}
              >
                {m.perPlatform && (
                  <div className="flex h-full w-full flex-col justify-end">
                    <div style={{ height: '30%', background: PLATFORM_COLORS.reddit, opacity: 0.85 }} />
                    <div style={{ height: '28%', background: PLATFORM_COLORS.google, opacity: 0.85 }} />
                    <div style={{ height: '42%', background: PLATFORM_COLORS.linkedin, opacity: 0.9 }} />
                  </div>
                )}
              </div>
            </div>
            <span className="text-[10px] text-ink/40">{m.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BudgetDemo() {
  const [view, setView] = useState<'cards' | 'chart'>('cards')
  const [year, setYear] = useState(2026)
  const [selected, setSelected] = useState<number | null>(6)

  return (
    <div className="flex h-full flex-col p-4 sm:p-5">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-ink">Budget planner</h3>
          <p className="text-[12px] text-ink/45">Plan your campaign budget month by month.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg border bg-paper p-0.5">
            <button
              type="button"
              onClick={() => setYear((y) => y - 1)}
              className="rounded-md p-1 text-ink/50 transition-colors hover:bg-ink/[0.05] hover:text-ink cursor-pointer"
              aria-label="Previous year"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[3rem] text-center text-[13px] font-medium tabular-nums">{year}</span>
            <button
              type="button"
              onClick={() => setYear((y) => y + 1)}
              className="rounded-md p-1 text-ink/50 transition-colors hover:bg-ink/[0.05] hover:text-ink cursor-pointer"
              aria-label="Next year"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border bg-paper px-3 py-1.5 text-[12px] font-medium text-ink transition-colors hover:bg-ink/[0.04] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Configure budget</span>
          </button>
        </div>
      </div>

      {/* toolbar: view toggle + annual total */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-lg border bg-paper p-0.5">
          {(['cards', 'chart'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={cn(
                'rounded-md px-3 py-1 text-[12px] font-medium capitalize transition-colors cursor-pointer',
                view === v ? 'bg-ink text-paper' : 'text-ink/55 hover:text-ink',
              )}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="text-[12px] text-ink/50">
          Annual total <span className="font-semibold text-ink">{money(annualTotal)}</span>
        </div>
      </div>

      {/* body */}
      <div className="mt-3 min-h-0 flex-1">
        {view === 'cards' ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {QUARTERS.map((q) => {
              const qTotal = q.months.reduce((s, i) => s + MONTHS[i].total, 0)
              return (
                <div key={q.label} className="space-y-2.5 rounded-xl border bg-surface/50 p-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-semibold text-ink/50">{q.label}</span>
                    <span className="text-[13px] font-semibold text-ink">{money(qTotal)}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {q.months.map((i) => (
                      <MonthCard
                        key={i}
                        m={MONTHS[i]}
                        selected={selected === i}
                        onClick={() => setSelected(i)}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <BarChart />
        )}
      </div>
    </div>
  )
}
