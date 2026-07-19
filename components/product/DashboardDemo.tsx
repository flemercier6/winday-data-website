"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Pill } from "@/components/ui/Pill";
import { KpiCard, Tabs } from "./atoms";
import { AreaChart } from "./AreaChart";
import { LinkedInLogo, GoogleLogo, RedditLogo } from "@/components/brand/PlatformLogos";
import { cn } from "@/lib/utils";
import {
  Home09Icon,
  DashboardSquare01Icon,
  Task01Icon,
  Wallet01Icon,
  Analytics02Icon,
  Notification01Icon,
  Calendar03Icon,
  ArrowRight01Icon,
  RefreshIcon,
  Search01Icon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons";

type RangeT = "7d" | "30d" | "MTD";
type TabT = "perf" | "leads" | "companies";

const NAV_MAIN = [
  { icon: Home09Icon, label: "Home" },
  { icon: Analytics02Icon, label: "Overview" },
];
const NAV_WS = [
  { icon: DashboardSquare01Icon, label: "Dashboard", active: true },
  { icon: Task01Icon, label: "Tasks" },
  { icon: Wallet01Icon, label: "Budget planning" },
  { icon: Analytics02Icon, label: "Competitive intel." },
  { icon: Notification01Icon, label: "Notifications" },
];

const CHART: Record<RangeT, number[]> = {
  "7d": [320, 280, 410, 360, 480, 430, 520],
  "30d": [300, 360, 280, 420, 380, 300, 340, 460, 500, 380, 320, 300, 480, 520, 440],
  MTD: [280, 340, 300, 260, 380, 420, 360, 300, 340, 500, 460, 380],
};

const KPIS: Record<TabT, { label: string; value: string; delta: string; favorable: boolean }[]> = {
  perf: [
    { label: "Spend", value: "$7,475", delta: "-2.1%", favorable: true },
    { label: "Impressions", value: "76.0k", delta: "+7.1%", favorable: true },
    { label: "Clicks", value: "3.0k", delta: "+4.2%", favorable: true },
    { label: "CTR", value: "3.98%", delta: "+1.1%", favorable: true },
    { label: "CPC", value: "$2.47", delta: "-3.4%", favorable: true },
    { label: "Leads", value: "17", delta: "+13%", favorable: true },
  ],
  leads: [
    { label: "Leads", value: "17", delta: "+13%", favorable: true },
    { label: "CPL", value: "$439", delta: "-6.0%", favorable: true },
    { label: "MQL", value: "9", delta: "+2", favorable: true },
    { label: "SQL", value: "4", delta: "+1", favorable: true },
    { label: "Meetings", value: "3", delta: "+1", favorable: true },
    { label: "Pipeline", value: "$48k", delta: "+22%", favorable: true },
  ],
  companies: [
    { label: "Companies", value: "42", delta: "+8", favorable: true },
    { label: "Engaged", value: "18", delta: "+5", favorable: true },
    { label: "Hot tier", value: "5", delta: "+2", favorable: true },
    { label: "Warm tier", value: "9", delta: "+3", favorable: true },
    { label: "Cold tier", value: "28", delta: "+3", favorable: true },
    { label: "Reached", value: "76%", delta: "+4%", favorable: true },
  ],
};

const CAMPAIGNS = [
  { name: "TLA UK — Paul Berloty", status: "Active", spend: "4 210 €", proj: 109, tone: "warning" as const },
  { name: "Lead magnet Batch 3", status: "Active", spend: "3 180 €", proj: 98, tone: "brand" as const },
  { name: "Engagement Tier 1", status: "Paused", spend: "2 450 €", proj: 74, tone: "danger" as const },
  { name: "ABM — Enterprise DACH", status: "Active", spend: "1 980 €", proj: 92, tone: "brand" as const },
];

export function DashboardDemo() {
  const [range, setRange] = useState<RangeT>("30d");
  const [tab, setTab] = useState<TabT>("perf");
  const [active, setActive] = useState(0);
  const [withSpend, setWithSpend] = useState(true);

  return (
    <div className="flex min-h-[520px] w-full overflow-hidden text-ink">
      {/* Sidebar */}
      <aside className="hidden w-52 shrink-0 flex-col border-r border-line-subtle bg-surface-raised/70 p-2.5 sm:flex">
        <button className="mb-3 flex w-full items-center gap-2 rounded-md border border-line-subtle bg-surface p-1.5 text-left">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-inverse text-[11px] font-semibold text-ink-inverse">
            L
          </span>
          <span className="flex-1 text-[13px] font-medium">Linkup</span>
          <Icon icon={ArrowRight01Icon} size={13} className="rotate-90 text-ink-muted" />
        </button>

        <SidebarGroup items={NAV_MAIN} />
        <div className="mt-3 px-2 pb-1 text-[10px] font-medium uppercase tracking-wider text-ink-muted">
          Workspace
        </div>
        <SidebarGroup items={NAV_WS} />
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-line-subtle px-4 py-3">
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold">Dashboard</h3>
            <p className="truncate text-[12px] text-ink-muted">
              Overview of the campaigns assigned to this workspace.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-md border border-line-subtle bg-surface px-2.5 py-1.5 text-[12px] text-ink-secondary md:inline-flex">
              <Icon icon={Calendar03Icon} size={13} />
              Jun 19 → Jul 17
            </span>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-line-subtle bg-surface px-2.5 py-1.5 text-[12px] font-medium hover:bg-surface-hover">
              <Icon icon={RefreshIcon} size={13} />
              Sync
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 p-4">
          {/* Platform pills + tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <PlatformChip logo={<LinkedInLogo size={14} />} label="LinkedIn" count={1} />
            <PlatformChip logo={<RedditLogo size={14} />} label="Reddit" count={1} />
            <PlatformChip logo={<GoogleLogo size={14} />} label="Google" count={1} />
            <div className="ml-auto inline-flex rounded-md border border-line-subtle bg-surface-raised p-0.5">
              {(["7d", "30d", "MTD"] as RangeT[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={cn(
                    "rounded-[5px] px-2 py-0.5 text-[12px] font-medium transition-colors",
                    range === r ? "bg-inverse text-ink-inverse" : "text-ink-secondary hover:text-ink",
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <Tabs
            options={[
              { id: "perf", label: "Performance" },
              { id: "leads", label: "Leads" },
              { id: "companies", label: "Companies" },
            ]}
            value={tab}
            onChange={setTab}
          />

          {/* KPI grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {KPIS[tab].map((k, i) => (
              <button key={k.label} onClick={() => setActive(i)} className="text-left">
                <KpiCard
                  label={k.label}
                  value={k.value}
                  delta={k.delta}
                  favorable={k.favorable}
                  active={active === i}
                />
              </button>
            ))}
          </div>

          {/* Chart card */}
          <div className="rounded-md border border-line-subtle bg-surface p-3.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[13px] font-medium">Daily performance</span>
              <span className="flex items-center gap-1.5 text-[11px] text-ink-muted">
                <span className="h-2 w-2 rounded-full bg-chart-1" />
                Spend
              </span>
            </div>
            <AreaChart data={CHART[range]} height={132} />
          </div>

          {/* Campaign explorer */}
          <div className="rounded-md border border-line-subtle bg-surface">
            <div className="flex items-center justify-between border-b border-line-subtle p-3">
              <div>
                <div className="text-[13px] font-medium">Campaign explorer</div>
                <div className="text-[11px] text-ink-muted">
                  Check rows to filter the KPIs and chart.
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setWithSpend((v) => !v)}
                  className="flex items-center gap-1.5 text-[12px] text-ink-secondary"
                >
                  <span
                    className={cn(
                      "relative h-4 w-7 rounded-full transition-colors",
                      withSpend ? "bg-brand" : "bg-line-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all",
                        withSpend ? "left-3.5" : "left-0.5",
                      )}
                    />
                  </span>
                  With spend
                </button>
                <Icon icon={Search01Icon} size={15} className="hidden text-ink-muted sm:block" />
              </div>
            </div>
            <table className="w-full text-[12px]">
              <thead>
                <tr className="text-[11px] uppercase tracking-wide text-ink-muted">
                  <th className="px-3 py-2 text-left font-medium">Campaign</th>
                  <th className="px-3 py-2 text-left font-medium">Status</th>
                  <th className="px-3 py-2 text-right font-medium">Spent</th>
                  <th className="px-3 py-2 text-right font-medium">Proj.</th>
                </tr>
              </thead>
              <tbody>
                {CAMPAIGNS.filter((c) => !withSpend || c.spend).map((c) => (
                  <tr key={c.name} className="border-t border-line-subtle">
                    <td className="max-w-0 truncate px-3 py-2 font-medium text-ink">{c.name}</td>
                    <td className="px-3 py-2">
                      <Pill tone={c.status === "Active" ? "success" : "neutral"} dot>
                        {c.status}
                      </Pill>
                    </td>
                    <td className="px-3 py-2 text-right tabular text-ink-secondary">{c.spend}</td>
                    <td
                      className={cn(
                        "px-3 py-2 text-right font-medium tabular",
                        c.proj >= 105 ? "text-ochre-700" : c.proj < 85 ? "text-clay-700" : "text-brand-text",
                      )}
                    >
                      {c.proj}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarGroup({
  items,
}: {
  items: { icon: any; label: string; active?: boolean }[];
}) {
  return (
    <nav className="flex flex-col gap-0.5">
      {items.map((it) => (
        <span
          key={it.label}
          className={cn(
            "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] transition-colors",
            it.active
              ? "bg-surface font-medium text-ink shadow-float"
              : "text-ink-secondary hover:bg-surface hover:text-ink",
          )}
        >
          <Icon icon={it.icon} size={16} className={it.active ? "text-brand" : "text-ink-muted"} />
          {it.label}
        </span>
      ))}
    </nav>
  );
}

function PlatformChip({
  logo,
  label,
  count,
}: {
  logo: React.ReactNode;
  label: string;
  count: number;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line-subtle bg-surface px-2.5 py-1 text-[12px] font-medium">
      {logo}
      {label}
      <span className="text-ink-muted">{count}</span>
    </span>
  );
}
