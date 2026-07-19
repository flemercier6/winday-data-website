import { FeatureSection } from '../ui/FeatureSection'
import { ProductFrame } from '../ui/ProductFrame'
import { McpDemo } from '../demos/McpDemo'

export function Mcp() {
  return (
    <FeatureSection
      id="mcp"
      reverse
      painterly="meadow"
      eyebrow="MCP connector"
      title="Talk to your ad accounts. Literally."
      body="Winday speaks MCP, so your favourite AI can read performance and take action for you — no CSV exports, no copy-paste, no tab archaeology."
      linkLabel="Read the MCP docs"
      href="#"
      media={
        <ProductFrame url="mcp · winday" tone="ink" className="h-[500px]">
          <McpDemo />
        </ProductFrame>
      }
    />
  )
}
