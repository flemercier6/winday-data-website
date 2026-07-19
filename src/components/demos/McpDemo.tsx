import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Terminal, ArrowUp } from 'lucide-react'
import { cn } from '@/lib/cn'

type Exchange = {
  q: string
  tool: string
  args: string
  result: string[]
  answer: string
}

const EXCHANGES: Exchange[] = [
  {
    q: 'Which campaigns are overspending this week?',
    tool: 'winday.get_campaign_performance',
    args: 'period: "7d", pacing: ">1.2"',
    result: ['LinkedIn · BOFU Retarget — 138% pace', 'Google · Brand Defense — 124% pace', 'Reddit · Prospecting — 121% pace'],
    answer: 'Three campaigns are pacing hot. Want me to trim their daily budgets by 15% to land on plan?',
  },
  {
    q: 'What is my blended cost per lead across all clients?',
    tool: 'winday.get_budget_status',
    args: 'scope: "all_workspaces"',
    result: ['Blended CPL: $241 (−9% vs last month)', 'Best: Northwind $190 · Worst: Lumen $330'],
    answer: 'Blended CPL is $241, down 9%. Lumen is dragging the average — mostly BOFU frequency. Shall I dig in?',
  },
  {
    q: 'Pause anything under a 1.5% CTR on LinkedIn.',
    tool: 'winday.pause_linkedin_campaign',
    args: 'filter: "ctr < 0.015"',
    result: ['Paused 2 creatives in "TOFU · Thought Leader"', 'Est. saved: $420 / week'],
    answer: 'Done — paused 2 underperformers and freed about $420/week. I logged it to the workspace timeline.',
  },
]

export function McpDemo() {
  const [idx, setIdx] = useState(0)
  const ex = EXCHANGES[idx]

  return (
    <div className="flex h-full flex-col bg-ink text-paper">
      {/* header */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <Terminal className="h-4 w-4 text-paper/60" />
        <span className="font-mono text-[12px] text-paper/60">winday · mcp server</span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-paper/70">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" /> connected
        </span>
      </div>

      {/* conversation */}
      <div className="min-h-[260px] flex-1 space-y-3 overflow-hidden p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            {/* user */}
            <div className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-white/10 px-3.5 py-2 text-[14px]">
                {ex.q}
              </div>
            </div>

            {/* tool call */}
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <div className="flex items-center gap-2 font-mono text-[12px] text-paper/70">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                <span className="text-violet-300">call</span> {ex.tool}
              </div>
              <div className="mt-1 pl-5 font-mono text-[11.5px] text-paper/45">{ex.args}</div>
              <div className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2.5">
                {ex.result.map((r, i) => (
                  <motion.div
                    key={r}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                    className="flex items-center gap-2 text-[13px] text-paper/85"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-400" />
                    {r}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* assistant answer */}
            <div className="flex justify-start">
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.07] px-3.5 py-2 text-[14px] text-paper/90">
                {ex.answer}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* prompt chips */}
      <div className="border-t border-white/10 p-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {EXCHANGES.map((e, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[12px] transition-colors duration-200 cursor-pointer',
                idx === i
                  ? 'border-white/20 bg-white/15 text-paper'
                  : 'border-white/10 text-paper/55 hover:bg-white/[0.06]',
              )}
            >
              {e.q.length > 34 ? e.q.slice(0, 32) + '…' : e.q}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
          <span className="font-mono text-[13px] text-paper/40">Ask your ad accounts anything…</span>
          <span className="ml-auto grid h-6 w-6 place-items-center rounded-lg bg-white/15">
            <ArrowUp className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}
