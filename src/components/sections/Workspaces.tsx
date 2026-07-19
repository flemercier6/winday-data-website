import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { PainterlyBackground } from '../ui/PainterlyBackground'
import { ProductFrame } from '../ui/ProductFrame'
import { WorkspaceDemo } from '../demos/WorkspaceDemo'

export function Workspaces() {
  return (
    <section id="workspaces" className="shell scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        {/* Boxed "encadré" panel (Cursor-style) holding the copy + preview */}
        <div className="overflow-hidden rounded-[12px] border border-ink/10 bg-surface/50">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-12 lg:p-12">
            <SectionHeading
              eyebrow="Multi-workspace"
              title="A clean desk for every client."
              body="Spin up an isolated workspace per client or brand. Data, billing and access each keep to their own lane — and you hop between them in a single keystroke."
              linkLabel="How workspaces work"
              href="#"
            />

            {/* Preview sits in its own container over a background image
                (placeholder painting for now — swap for the shared image via
                PainterlyBackground's `image` prop). */}
            <div className="relative overflow-hidden rounded-[12px] p-6 sm:p-10">
              <PainterlyBackground variant="sunset" />
              <div className="relative flex justify-center">
                <ProductFrame tone="paper" className="h-[520px] w-full max-w-[560px]">
                  <div className="h-full overflow-auto">
                    <WorkspaceDemo />
                  </div>
                </ProductFrame>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
