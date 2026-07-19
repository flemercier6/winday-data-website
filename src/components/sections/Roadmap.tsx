import { type ReactNode } from 'react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProductFrame } from '../ui/ProductFrame'
import { SoonBadge } from '../ui/Badge'
import { PainterlyBackground } from '../ui/PainterlyBackground'
import { SignalsDemo } from '../demos/SignalsDemo'
import { AutomationsDemo } from '../demos/AutomationsDemo'

function RoadmapCard({
  title,
  body,
  children,
}: {
  title: string
  body: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="display max-w-[16ch] text-[clamp(1.5rem,2.4vw,2rem)] text-ink">{title}</h3>
        <SoonBadge className="mt-1 shrink-0" />
      </div>
      <p className="mb-5 max-w-[42ch] text-[16px] leading-relaxed text-ink/65">{body}</p>
      <ProductFrame tone="paper" className="h-[364px]">
        {children}
      </ProductFrame>
    </div>
  )
}

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-24 py-16 sm:py-24">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[12px] px-6 py-14 sm:px-12 sm:py-20">
          <PainterlyBackground variant="sunset" />
          {/* soft paper scrim so text stays legible over the painting */}
          <div className="absolute inset-0 bg-paper/55" aria-hidden="true" />

          <div className="relative">
            <Reveal className="mx-auto max-w-prose">
              <SectionHeading
                align="center"
                eyebrow="On the roadmap"
                title="The busywork is next on the chopping block."
                body="Two things we're shipping soon — so Winday doesn't just show you what happened, it tells you what matters and acts on it."
              />
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
              <Reveal>
                <RoadmapCard
                  title="Your accounts, whispering the good stuff."
                  body="Winday watches every account and surfaces what actually moved — before it becomes a Monday-morning fire drill."
                >
                  <SignalsDemo />
                </RoadmapCard>
              </Reveal>
              <Reveal delay={0.1}>
                <RoadmapCard
                  title="Set it. Forget it. Responsibly."
                  body="Always-on agents that run on a schedule or a trigger: pause the losers, scale the winners, rebalance the spend — while you sleep."
                >
                  <AutomationsDemo />
                </RoadmapCard>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
