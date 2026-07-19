import { Layers, Bot, UserRound } from 'lucide-react'
import { Reveal } from '../ui/Reveal'

const VALUES = [
  {
    icon: Layers,
    title: 'One tab, every platform',
    body: 'The whole media stack in a single view — no exports, no spreadsheet duct tape.',
  },
  {
    icon: Bot,
    title: 'MCP-native from day one',
    body: 'Built so your AI can read the numbers and act, not just admire a dashboard.',
  },
  {
    icon: UserRound,
    title: 'Made for teams of one',
    body: 'Agency-grade control, indie-grade speed. No onboarding call required.',
  },
]

export function Manifesto() {
  return (
    <section className="shell py-20 sm:py-28">
      <Reveal className="mx-auto max-w-[46rem] text-center">
        <p className="eyebrow mb-6">The new way to run paid media</p>
        <p className="display text-[clamp(2rem,4.4vw,3.4rem)] text-ink">
          Independent shouldn't mean{' '}
          <span className="italic text-ink/40">outgunned.</span>
        </p>
        <p className="mx-auto mt-6 max-w-[52ch] text-[18px] leading-relaxed text-ink/65">
          Big agencies have data teams, dashboards and automation on tap. Winday hands the same
          firepower to the freelancer, the growth lead and the media buyer — in one calm place that
          moves as fast as you do.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <div className="flex h-full flex-col rounded-[12px] border bg-surface/50 p-6">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-ink text-paper">
                <v.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="text-[17px] font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{v.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
