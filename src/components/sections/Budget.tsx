import { FeatureSection } from '../ui/FeatureSection'
import { ProductFrame } from '../ui/ProductFrame'
import { BudgetDemo } from '../demos/BudgetDemo'

export function Budget() {
  return (
    <FeatureSection
      id="budget"
      eyebrow="Budget planner"
      title="Spend with a plan, not a prayer."
      body="Map out every month and platform before the quarter starts, watch real spend fill in as the year unfolds, and keep the whole plan on one honest screen."
      linkLabel="Explore the planner"
      href="#"
      media={
        <ProductFrame url="app.winday.co/budget" tone="paper">
          <BudgetDemo />
        </ProductFrame>
      }
    />
  )
}
