import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/cn'

type Rule = {
  key: string
  when: string
  then: string
  log: string
}

const RULES: Rule[] = [
  { key: 'pause', when: 'CPL > $80 for 3 days', then: 'Pause the campaign', log: 'Paused “TOFU · Broad” — CPL $92' },
  { key: 'scale', when: 'ROAS > 3 and pacing < 90%', then: 'Raise budget +20%', log: 'Scaled “Retarget · Warm” +20%' },
  { key: 'rebalance', when: 'Weekly', then: 'Rebalance across platforms', log: 'Moved $600 → Reddit (best CPL)' },
]

export function AutomationsDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({ pause: true, scale: true, rebalance: false })
  const active = RULES.filter((r) => on[r.key])

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[14px] font-semibold text-ink">Automations</span>
        <span className="text-[12px] text-ink/45">{active.length} active</span>
      </div>

      <div className="flex flex-col gap-2">
        {RULES.map((r) => (
          <div
            key={r.key}
            className={cn(
              'rounded-xl border px-3 py-2.5 transition-colors duration-200',
              on[r.key] ? 'bg-paper' : 'bg-transparent',
            )}
          >
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1 text-[13px] leading-snug">
                <span className="text-ink/45">When </span>
                <span className="font-medium text-ink">{r.when}</span>
                <span className="text-ink/45"> → </span>
                <span className="font-medium" style={{ color: '#3f7d5b' }}>
                  {r.then}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on[r.key]}
                onClick={() => setOn((s) => ({ ...s, [r.key]: !s[r.key] }))}
                className={cn(
                  'relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 cursor-pointer',
                  on[r.key] ? 'bg-accent' : 'bg-ink/15',
                )}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={cn(
                    'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow',
                    on[r.key] ? 'left-[18px]' : 'left-0.5',
                  )}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* action log */}
      <div className="mt-3 rounded-xl bg-ink px-3 py-2.5 font-mono text-[11.5px] text-paper/80">
        <div className="mb-1.5 text-paper/40">agent log</div>
        <div className="space-y-1">
          <AnimatePresence initial={false} mode="popLayout">
            {active.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-paper/40">
                — no rules active —
              </motion.div>
            ) : (
              active.map((r) => (
                <motion.div
                  key={r.key}
                  layout
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-emerald-400">✓</span>
                  {r.log}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
