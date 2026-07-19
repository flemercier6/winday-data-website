import { ArrowRight } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { PainterlyBackground } from './ui/PainterlyBackground'
import { ProductFrame } from './ui/ProductFrame'
import { ScaledPreview } from './ui/ScaledPreview'
import { DashboardDemo } from './demos/DashboardDemo'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* soft top glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-70"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgba(63,125,91,0.08) 0%, rgba(247,247,244,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="shell relative">
        <Reveal className="mx-auto max-w-prose text-center">
          <h1 className="display mx-auto text-[clamp(2.6rem,6.2vw,4.15rem)] text-ink">
            Turn every Ad day&nbsp;
            <br className="hidden sm:block" />
            into a Winday.
          </h1>
        </Reveal>

        <Reveal delay={0.08} className="mx-auto mt-6 max-w-[54ch] text-center">
          <p className="text-[18px] leading-relaxed text-ink/65">
            Winday is your command center for running Smart Paid Media Campaigns across every ad
            platform.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#get-started" className="btn-primary">
            Get started
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#platforms" className="btn-secondary">
            Discover the features
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>

      {/* Product container: painterly bg + floating browser window */}
      <div className="shell relative mt-14 sm:mt-16">
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[16px] p-5 sm:p-9 lg:p-12">
            <PainterlyBackground variant="lavender" />
            <div className="relative flex justify-center">
              <ProductFrame tone="paper" className="w-full max-w-[1160px]">
                <ScaledPreview baseWidth={1160} baseHeight={720}>
                  <DashboardDemo />
                </ScaledPreview>
              </ProductFrame>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
