import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Command, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type Workspace = {
  key: string
  name: string
  color: string
  spend: string
  leads: string
  cpl: string
  platforms: string[]
}

const WORKSPACES: Workspace[] = [
  { key: 'aurora', name: 'Aurora Labs', color: '#3f7d5b', spend: '$18.4k', leads: '62', cpl: '$297', platforms: ['#0a66c2', '#c9992a'] },
  { key: 'northwind', name: 'Northwind', color: '#b08442', spend: '$9.1k', leads: '48', cpl: '$190', platforms: ['#0a66c2', '#ff4500', '#c9992a'] },
  { key: 'lumen', name: 'Lumen AI', color: '#7a5cc0', spend: '$26.7k', leads: '81', cpl: '$330', platforms: ['#0a66c2', '#3b6bd6'] },
  { key: 'ravel', name: 'Ravel', color: '#c85a54', spend: '$4.8k', leads: '23', cpl: '$209', platforms: ['#ff4500', '#111111'] },
]

export function WorkspaceDemo() {
  const [active, setActive] = useState('aurora')
  const ws = WORKSPACES.find((w) => w.key === active)!

  return (
    <div className="flex h-full flex-col gap-4 p-5 sm:flex-row sm:p-6">
      {/* switcher */}
      <div className="w-full shrink-0 sm:w-[220px]">
        <div className="mb-2 flex items-center gap-2 rounded-lg border bg-surface/70 px-2.5 py-1.5 text-[12px] text-ink/50">
          <Command className="h-3.5 w-3.5" />
          <span>Switch workspace</span>
          <kbd className="ml-auto rounded bg-ink/[0.06] px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
        </div>
        <ul className="flex flex-col gap-1">
          {WORKSPACES.map((w) => (
            <li key={w.key}>
              <button
                type="button"
                onClick={() => setActive(w.key)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors duration-200 cursor-pointer',
                  active === w.key ? 'bg-ink/[0.06]' : 'hover:bg-ink/[0.03]',
                )}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[13px] font-semibold text-white"
                  style={{ background: w.color }}
                >
                  {w.name.charAt(0)}
                </span>
                <span className={cn('text-[14px]', active === w.key ? 'font-semibold text-ink' : 'text-ink/70')}>
                  {w.name}
                </span>
                {active === w.key && <ChevronRight className="ml-auto h-4 w-4 text-ink/40" />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* preview */}
      <div className="min-w-0 flex-1 rounded-xl border bg-paper p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={ws.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-xl text-[16px] font-semibold text-white"
                style={{ background: ws.color }}
              >
                {ws.name.charAt(0)}
              </span>
              <div>
                <div className="text-[16px] font-semibold text-ink">{ws.name}</div>
                <div className="flex items-center gap-1.5">
                  {ws.platforms.map((p, i) => (
                    <span key={i} className="h-2 w-2 rounded-full" style={{ background: p }} />
                  ))}
                  <span className="ml-1 text-[12px] text-ink/45">{ws.platforms.length} platforms</span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { label: 'Spend · MTD', value: ws.spend },
                { label: 'Leads', value: ws.leads },
                { label: 'Cost / lead', value: ws.cpl },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border bg-surface/60 px-3 py-2.5">
                  <div className="text-[11px] uppercase tracking-wide text-ink/40">{s.label}</div>
                  <div className="mt-1 text-[18px] font-semibold tabular-nums text-ink">{s.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-lg bg-accent/[0.08] px-3 py-2 text-[13px] text-ink/70">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Isolated data, billing and access — nothing bleeds between clients.
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
