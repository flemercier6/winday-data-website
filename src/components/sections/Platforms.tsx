import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { PainterlyBackground } from '../ui/PainterlyBackground'
import { ProductFrame } from '../ui/ProductFrame'
import { ScaledPreview } from '../ui/ScaledPreview'
import { ConnectorsPopoverDemo } from '../demos/ConnectorsPopoverDemo'

export function Platforms() {
  return (
    <section id="platforms" className="scroll-mt-24 bg-paper py-24 sm:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Multi-platform"
            title="Every platform, one roof."
            body="Ad accounts, analytics and your CRM — connect each once and Winday keeps every number flowing into a single, always-fresh view."
            linkLabel="Learn about connectors"
            href="#"
          />
        </Reveal>

        {/* The real connectors popover, lifted from the app */}
        <Reveal delay={0.1} className="mt-12 sm:mt-14">
          <div className="relative overflow-hidden rounded-[12px] p-5 sm:p-9 lg:p-12">
            <PainterlyBackground variant="meadow" />
            <div className="relative flex justify-center">
              <ProductFrame url="data.winday.app" tone="paper" className="w-full max-w-[1080px]">
                <ScaledPreview baseWidth={1240} baseHeight={740}>
                  <ConnectorsPopoverDemo />
                </ScaledPreview>
              </ProductFrame>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
