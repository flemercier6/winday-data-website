import { FeatureSection } from '../ui/FeatureSection'
import { ProductFrame } from '../ui/ProductFrame'
import { WorkspaceDemo } from '../demos/WorkspaceDemo'

export function Workspaces() {
  return (
    <FeatureSection
      id="workspaces"
      eyebrow="Multi-workspace"
      title="A clean desk for every client."
      body="Spin up an isolated workspace per client or brand. Data, billing and access each keep to their own lane — and you hop between them in a single keystroke."
      linkLabel="How workspaces work"
      href="#"
      media={
        <ProductFrame url="app.winday.co" tone="paper" className="h-[440px]">
          <WorkspaceDemo />
        </ProductFrame>
      }
    />
  )
}
