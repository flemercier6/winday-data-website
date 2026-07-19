import { LayoutDashboard, Wallet, Bot } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { cn } from '@/lib/cn'

const ITEMS = [
  {
    icon: LayoutDashboard,
    title: 'One dashboard, every account.',
    body: 'A multi-tenant control room pulls LinkedIn, Google and Reddit into one live view — every client, every campaign, one honest place to steer spend and performance.',
  },
  {
    icon: Wallet,
    title: 'Budgets that stay in their lane.',
    body: 'Plan and pace budgets per workspace and per platform, with forecasts that keep every account on track — no spreadsheet gymnastics required.',
  },
  {
    icon: Bot,
    title: 'Let an agent do the busywork.',
    body: 'A native MCP server hands the repetitive work — pulling data, syncing platforms, drafting changes — to an AI agent, while you stay firmly in control.',
  },
]

function SparkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5c.7 5.6 3.2 8.1 8.8 8.8-5.6.7-8.1 3.2-8.8 8.8-.7-5.6-3.2-8.1-8.8-8.8C8.8 9.6 11.3 7.1 12 1.5Z" />
    </svg>
  )
}

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-paper py-24 sm:py-32">
      <div className="shell">
        <Reveal className="flex flex-col items-center text-center">
          <SparkMark className="h-7 w-7 text-ink" />
          <h2 className="display mt-8 text-[clamp(2.2rem,4.6vw,3.4rem)] text-ink">
            Three ways to win your day.
          </h2>
          <p className="mt-5 max-w-[48ch] text-[18px] leading-relaxed text-ink/55">
            The essentials, up front — a quick tour of what Winday does before we get into the detail.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-y-12 sm:mt-20 md:grid-cols-3 md:gap-0">
          {ITEMS.map((item, i) => (
            <Reveal
              key={item.title}
              delay={0.06 * i}
              className={cn(
                'md:border-t md:px-9 md:pt-12',
                i === 0 ? 'md:pl-0' : 'md:border-l',
                i === ITEMS.length - 1 && 'md:pr-0',
              )}
            >
              <item.icon className="h-6 w-6 text-ink" strokeWidth={1.6} />
              <h3 className="mt-5 font-display text-[21px] leading-snug tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink/55">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
