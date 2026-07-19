import { Reveal } from "@/components/ui/Reveal";
import { FeatureSection } from "./FeatureSection";
import { ConnectorsDemo } from "@/components/product/ConnectorsDemo";
import { WorkspacesDemo } from "@/components/product/WorkspacesDemo";
import { McpDemo } from "@/components/product/McpDemo";
import { BudgetPlannerDemo } from "@/components/product/BudgetPlannerDemo";
import { SignalsDemo } from "@/components/product/SignalsDemo";
import { AutomationsDemo } from "@/components/product/AutomationsDemo";
import {
  PlugSocketIcon,
  UserGroupIcon,
  AiBrain01Icon,
  Wallet01Icon,
  Notification01Icon,
  FlashIcon,
} from "@hugeicons/core-free-icons";

export function FeatureShowcase() {
  return (
    <div id="product" className="scroll-mt-24">
      {/* Section intro */}
      <div className="mx-auto max-w-content px-5 pt-20 text-center lg:px-8">
        <Reveal>
          <p className="text-[13px] font-medium uppercase tracking-wider text-ink-muted">
            The product
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display mx-auto mt-3 max-w-2xl text-balance text-[32px] leading-[1.1] tracking-tight text-ink sm:text-[44px]">
            Run paid media like a team of ten.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-prose text-pretty text-[16px] leading-7 text-ink-secondary">
            Six pieces, one cockpit. Everything below is live — click around.
          </p>
        </Reveal>
      </div>

      <FeatureSection
        eyebrow="Multi-tenant"
        eyebrowIcon={PlugSocketIcon}
        scene="sky"
        title="Every platform, under one roof."
        description="Plug LinkedIn, Google, Reddit and more into a single cockpit. Winday keeps each connection scoped and each token isolated — you buy across networks without juggling ten tabs."
        bullets={[
          "One OAuth per platform, connected in seconds",
          "Tokens stored per workspace, never shared",
          "New networks added continuously",
        ]}
        cta={{ label: "Explore connections", href: "#" }}
        demo={<ConnectorsDemo />}
      />

      <FeatureSection
        eyebrow="Multi-workspace"
        eyebrowIcon={UserGroupIcon}
        scene="dawn"
        reverse
        title="One cockpit per client. Switch in a keystroke."
        description="Give every client its own workspace — its own platforms, budgets, dashboards and members. Jump between them instantly, and nothing ever bleeds across."
        bullets={[
          "Isolated data, budgets and members per workspace",
          "Assign only the platforms a client actually runs",
          "Switch context without losing your place",
        ]}
        demo={<WorkspacesDemo />}
      />

      <FeatureSection
        id="mcp"
        eyebrow="MCP Connector"
        eyebrowIcon={AiBrain01Icon}
        scene="dusk"
        title="Your paid media data, in any AI."
        description="Winday speaks MCP. Point Claude, Cursor or your own agent at your account and ask real questions — pacing, leads, CPL — answered from live data, not a stale export."
        bullets={[
          "A standard Model Context Protocol endpoint",
          "Read your metrics from any MCP-capable assistant",
          "Scoped, revocable access per workspace",
        ]}
        demo={<McpDemo />}
      />

      <FeatureSection
        id="budget"
        eyebrow="Budget Planner"
        eyebrowIcon={Wallet01Icon}
        scene="meadow"
        reverse
        title="Pace budgets that never overspend."
        description="Set a monthly budget per platform and Winday projects your run-rate to month-end. Overspend and underdelivery are flagged before they ever cost you a client."
        bullets={[
          "Live projection vs. budget, per platform",
          "Over- and under-pacing flagged with clear thresholds",
          "Apply a budget across upcoming months in one move",
        ]}
        cta={{ label: "See how pacing works", href: "#" }}
        demo={<BudgetPlannerDemo />}
      />

      <FeatureSection
        eyebrow="Signals"
        eyebrowIcon={Notification01Icon}
        soon
        scene="slate"
        title="The anomaly finds you first."
        description="Overspend, saturation, a tracking drop to zero — Signals watches every workspace and surfaces what needs you, so you stop refreshing dashboards at midnight."
        bullets={[
          "Pacing, saturation and tracking anomalies",
          "Ranked by workspace and severity",
          "Routed to where you already work",
        ]}
        demo={<SignalsDemo />}
      />

      <FeatureSection
        eyebrow="Automations"
        eyebrowIcon={FlashIcon}
        soon
        scene="sand"
        reverse
        title="Rules that run while you sleep."
        description="Turn every 'I should really…' into a rule. When a projection breaks 110%, pause and ping you. When a lead lands, push it to the CRM. You stay in control — the busywork doesn't."
        bullets={[
          "Simple when → then rules",
          "Trigger on budgets, metrics or schedules",
          "Toggle any rule on or off instantly",
        ]}
        demo={<AutomationsDemo />}
      />
    </div>
  );
}
