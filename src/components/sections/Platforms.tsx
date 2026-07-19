import { FeatureSection } from '../ui/FeatureSection'
import { ProductFrame } from '../ui/ProductFrame'
import { ConnectDemo } from '../demos/ConnectDemo'

export function Platforms() {
  return (
    <FeatureSection
      id="platforms"
      layout="stacked"
      eyebrow="Multi-platform"
      title="Every platform, one roof."
      body="LinkedIn, Google, Reddit, Meta, TikTok — connect once and stop paying the alt-tab tax. Every ad account pours into one honest, always-fresh view."
      linkLabel="See all integrations"
      href="#"
      media={
        <ProductFrame url="app.winday.co/connections" tone="paper" className="mx-auto max-w-[920px]">
          <ConnectDemo />
        </ProductFrame>
      }
    />
  )
}
