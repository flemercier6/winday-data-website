import { ArrowRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'

export function FinalCta() {
  return (
    <section id="get-started" className="shell scroll-mt-24 py-28 sm:py-36">
      <Reveal className="flex flex-col items-center text-center">
        <h2 className="display text-[clamp(2.6rem,6vw,4.25rem)] text-ink">Try Winday now.</h2>
        <a href="#" className="btn-primary mt-9 text-[16px]">
          Get started
          <ArrowRight className="h-4 w-4" />
        </a>
      </Reveal>
    </section>
  )
}
