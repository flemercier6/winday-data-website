import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { TrendingDown, TrendingUp, AlertTriangle, Eye, Timer, Zap } from 'lucide-react'

type Signal = {
  id: number
  icon: typeof Zap
  tone: 'up' | 'down' | 'warn' | 'watch'
  title: string
  detail: string
}

const POOL: Omit<Signal, 'id'>[] = [
  { icon: TrendingDown, tone: 'down', title: 'CTR sliding · LinkedIn BOFU', detail: '−18% over 3 days' },
  { icon: TrendingUp, tone: 'up', title: 'Reddit CPC improving', detail: '−12% week over week' },
  { icon: Timer, tone: 'warn', title: 'Budget pacing 3 days ahead', detail: 'Aurora Labs · $18.4k plan' },
  { icon: Eye, tone: 'watch', title: 'New competitor creative', detail: 'Spotted in Meta Ad Library' },
  { icon: Zap, tone: 'up', title: 'Lead spike · Northwind', detail: '+34% vs 7-day avg' },
  { icon: AlertTriangle, tone: 'warn', title: 'Frequency fatigue · Google Brand', detail: 'Freq 6.2 — refresh soon' },
]

const TONE: Record<Signal['tone'], { bg: string; fg: string }> = {
  up: { bg: 'rgba(63,125,91,0.12)', fg: '#3f7d5b' },
  down: { bg: 'rgba(200,90,84,0.12)', fg: '#c85a54' },
  warn: { bg: 'rgba(176,132,66,0.14)', fg: '#b08442' },
  watch: { bg: 'rgba(122,92,192,0.12)', fg: '#7a5cc0' },
}

export function SignalsDemo() {
  const reduce = useReducedMotion()
  const [feed, setFeed] = useState<Signal[]>(() =>
    POOL.slice(0, 4).map((s, i) => ({ ...s, id: i })),
  )

  useEffect(() => {
    if (reduce) return
    let n = 4
    const t = setInterval(() => {
      setFeed((prev) => {
        const next = { ...POOL[n % POOL.length], id: n }
        n += 1
        return [next, ...prev].slice(0, 4)
      })
    }, 2600)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-[14px] font-semibold text-ink">
          <span className="flex h-2 w-2">
            <span className="h-2 w-2 animate-pulseDot rounded-full bg-accent" />
          </span>
          Signals
        </span>
        <span className="text-[12px] text-ink/45">live</span>
      </div>
      <div className="flex flex-col gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {feed.map((s) => {
            const tone = TONE[s.tone]
            return (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 rounded-xl border bg-paper px-3 py-2.5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg" style={{ background: tone.bg }}>
                  <s.icon className="h-4 w-4" style={{ color: tone.fg }} strokeWidth={2} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[13.5px] font-medium text-ink">{s.title}</span>
                  <span className="block truncate text-[12px] text-ink/50">{s.detail}</span>
                </span>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
