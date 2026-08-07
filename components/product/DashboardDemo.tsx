"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { PerformanceChart, type ChartSeries, type MetricKind } from "./PerformanceChart";
import { LinkedInLogo, GoogleLogo, RedditLogo } from "@/components/brand/PlatformLogos";
import {
  Activity03Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  ArrowUpRight01Icon,
  BarChartIcon,
  Building03Icon,
  Calendar01Icon,
  Comment01Icon,
  ComputerIcon,
  Cursor02Icon,
  DashboardSquare01Icon,
  EyeIcon,
  Home01Icon,
  Image01Icon,
  Moon02Icon,
  Notification03Icon,
  PlayCircleIcon,
  RefreshIcon,
  SidebarLeftIcon,
  SparklesIcon,
  Sun03Icon,
  Target01Icon,
  Tick02Icon,
  TradeUpIcon,
  UnfoldMoreIcon,
  UserMultipleIcon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";

/**
 * DashboardDemo — a faithful replica of the Winday Data app's workspace
 * dashboard (`/w/:workspaceId/dashboard`), shown here on the demo workspace
 * "Acme Corp".
 *
 * It mirrors the real screen 1:1: floating sidebar card on the secondary
 * background, page-title header, platform tabs (LinkedIn / Reddit / Google),
 * four configurable KPI cards that drive the chart they sit above, the
 * "Daily performance" area chart and the Campaign explorer with its
 * campaigns / ad sets / ads drill-down.
 */

/* ------------------------------------------------------------------ */
/* Design-system values the app pins by position, not by meaning        */
/* ------------------------------------------------------------------ */

/** chart-1…6 of the Winday Data DS (light): blue, amber, fern, rust, orchid, slate. */
const CHART = ["#3670b2", "#9f6714", "#277c4d", "#a7362a", "#8c2c64", "#5b6b7c"] as const;

/** A card keeps its colour whatever metric it shows — card 0 is always blue. */
const cardColor = (index: number) => CHART[index % 4];

/* ------------------------------------------------------------------ */
/* Metrics                                                             */
/* ------------------------------------------------------------------ */

type Metric =
  | "spend"
  | "impressions"
  | "reach"
  | "frequency"
  | "clicks"
  | "conversions"
  | "videoViews"
  | "engagements"
  | "engagementRate"
  | "ctr"
  | "cpc"
  | "cpm"
  | "cpl";

const METRIC_META: Record<Metric, { label: string; kind: MetricKind; color: string; icon: any }> = {
  spend: { label: "Spend", kind: "money", color: CHART[0], icon: Wallet01Icon },
  impressions: { label: "Impressions", kind: "number", color: CHART[4], icon: EyeIcon },
  reach: { label: "Reach", kind: "number", color: CHART[5], icon: UserMultipleIcon },
  frequency: { label: "Avg frequency", kind: "ratio", color: CHART[3], icon: RefreshIcon },
  clicks: { label: "Clicks", kind: "number", color: CHART[1], icon: Cursor02Icon },
  conversions: { label: "Leads", kind: "number", color: CHART[5], icon: Target01Icon },
  videoViews: { label: "Video views", kind: "number", color: CHART[2], icon: PlayCircleIcon },
  engagements: { label: "Engagements", kind: "number", color: CHART[1], icon: Comment01Icon },
  engagementRate: { label: "Eng. rate", kind: "pct", color: CHART[2], icon: TradeUpIcon },
  ctr: { label: "CTR", kind: "pct", color: CHART[2], icon: Activity03Icon },
  cpc: { label: "CPC", kind: "money", color: CHART[3], icon: BarChartIcon },
  cpm: { label: "CPM", kind: "money", color: CHART[4], icon: EyeIcon },
  cpl: { label: "CPL", kind: "money", color: CHART[0], icon: Wallet01Icon },
};

/** Order of the card's metric dropdown, straight from the app. */
const DASHBOARD_METRICS: Metric[] = [
  "spend",
  "impressions",
  "reach",
  "frequency",
  "clicks",
  "conversions",
  "videoViews",
  "engagements",
  "engagementRate",
  "ctr",
  "cpc",
  "cpm",
  "cpl",
];

/** Shown when a workspace has no saved preference yet. */
const DEFAULT_CARD_METRICS: Metric[] = ["spend", "impressions", "clicks", "conversions"];

/* ------------------------------------------------------------------ */
/* Formatting — the app's format-number.ts, narrow no-break space and all */
/* ------------------------------------------------------------------ */

const THIN = " ";

function grouped(n: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits })
    .formatToParts(n)
    .map((p) => (p.type === "group" ? THIN : p.value))
    .join("");
}

/** 486.2k / 1.2M — the compact form the KPI cards use. */
function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";
  return grouped(Math.round(n));
}

function formatMoney(n: number): string {
  return n >= 100 ? `€${grouped(n)}` : `€${n.toFixed(2)}`;
}

const formatPct = (n: number) => n.toFixed(2) + "%";

/* ------------------------------------------------------------------ */
/* Demo data — workspace "Acme Corp", 09 Jul → 07 Aug 2026             */
/* ------------------------------------------------------------------ */

const WORKSPACE = "Acme Corp";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const RANGE_START = Date.UTC(2026, 6, 9);
const DAY_COUNT = 30;

const DAYS = Array.from({ length: DAY_COUNT }, (_, i) => new Date(RANGE_START + i * 86_400_000));
const pad2 = (n: number) => String(n).padStart(2, "0");
const DAY_LABELS = DAYS.map((d) => `${pad2(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]}`);
const RANGE_LABEL = [DAYS[0], DAYS[DAY_COUNT - 1]]
  .map((d) => `${pad2(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`)
  .join(" → ");

/** Daily LinkedIn spend, weekends dipping — every other series derives from it. */
const SPEND_BASE = [
  380, 410, 445, 268, 240, 470, 495, 460, 430, 452, 275, 250, 488, 505, 470, 442, 465, 290, 262,
  498, 520, 486, 455, 478, 300, 275, 510, 535, 500, 476,
];

/** Deterministic day-to-day variation (no Math.random — SSR must match). */
const wobble = (i: number, seed: number) => 1 + 0.16 * Math.sin(i * 0.9 + seed);

interface Point {
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  reach?: number;
  videoViews?: number;
  engagements?: number;
}

function buildPoints(
  scale: number,
  cpm: number,
  ctr: number,
  cvr: number,
  linkedInOnly: boolean,
): Point[] {
  return SPEND_BASE.map((base, i) => {
    const spend = Math.round(base * scale);
    const impressions = Math.round((spend / cpm) * 1000 * wobble(i, 0.4));
    const clicks = Math.round(impressions * ctr * wobble(i, 2.1));
    const conversions = Math.round(clicks * cvr * wobble(i, 3.7));
    const point: Point = { spend, impressions, clicks, conversions };
    if (linkedInOnly) {
      point.reach = Math.round(impressions * 0.41 * wobble(i, 5.2));
      point.videoViews = Math.round(impressions * 0.11 * wobble(i, 1.3));
      point.engagements = Math.round(impressions * 0.012 * wobble(i, 4.4));
    }
    return point;
  });
}

interface Totals {
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  reach?: number;
  videoViews?: number;
  engagements?: number;
}

function sumPoints(points: Point[], linkedInOnly: boolean): Totals {
  const t = points.reduce<Totals>(
    (acc, p) => ({
      spend: acc.spend + p.spend,
      impressions: acc.impressions + p.impressions,
      clicks: acc.clicks + p.clicks,
      conversions: acc.conversions + p.conversions,
      videoViews: (acc.videoViews ?? 0) + (p.videoViews ?? 0),
      engagements: (acc.engagements ?? 0) + (p.engagements ?? 0),
    }),
    { spend: 0, impressions: 0, clicks: 0, conversions: 0, videoViews: 0, engagements: 0 },
  );
  if (!linkedInOnly) return { ...t, videoViews: undefined, engagements: undefined };
  // Period reach comes from LinkedIn de-duplicated over the window — it is
  // never the sum of the daily figures.
  return { ...t, reach: Math.round(t.impressions * 0.28) };
}

/* ---- Campaign hierarchy ---- */

interface CampaignSeed {
  name: string;
  status: string;
  budget?: number;
  /** Relative share of spend / impressions / clicks / conversions. */
  w: [number, number, number, number];
  adSets: string[];
  ads: string[];
}

interface Row {
  id: string;
  name: string;
  sub?: string;
  status: string;
  adSets?: number;
  ads?: number;
  impressions: number;
  clicks: number;
  spend: number;
  conversions: number;
}

/** Integer split of `total` over `weights`, summing back to exactly `total`. */
function split(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) return weights.map(() => 0);
  const raw = weights.map((w) => (total * w) / sum);
  const out = raw.map((v) => Math.floor(v));
  const order = raw
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac);
  let rest = total - out.reduce((a, b) => a + b, 0);
  for (let k = 0; rest > 0; k++, rest--) out[order[k % order.length].i] += 1;
  return out;
}

/** Children inherit their parent's numbers, front-loaded (3, 2, 1, …). */
const childWeights = (n: number) => Array.from({ length: n }, (_, i) => n - i + 1);

function buildHierarchy(seeds: CampaignSeed[], totals: Totals, account: string) {
  const columns: (keyof Totals)[] = ["spend", "impressions", "clicks", "conversions"];
  const shares = columns.map((key, c) => split((totals[key] as number) ?? 0, seeds.map((s) => s.w[c])));

  const campaigns: Row[] = [];
  const adSets: Row[] = [];
  const ads: Row[] = [];

  seeds.forEach((seed, i) => {
    const [spend, impressions, clicks, conversions] = shares.map((s) => s[i]);
    campaigns.push({
      id: `c${i}`,
      name: seed.name,
      sub: seed.budget ? `${account} · Budget ${formatMoney(seed.budget)}` : account,
      status: seed.status,
      adSets: seed.adSets.length,
      ads: seed.ads.length,
      spend,
      impressions,
      clicks,
      conversions,
    });

    const asW = childWeights(seed.adSets.length);
    const asSplit = [spend, impressions, clicks, conversions].map((t) => split(t, asW));
    seed.adSets.forEach((name, j) => {
      adSets.push({
        id: `s${i}-${j}`,
        name,
        sub: `${account} · ${seed.name}`,
        status: seed.status,
        spend: asSplit[0][j],
        impressions: asSplit[1][j],
        clicks: asSplit[2][j],
        conversions: asSplit[3][j],
      });
    });

    const adW = childWeights(seed.ads.length);
    const adSplit = [spend, impressions, clicks, conversions].map((t) => split(t, adW));
    seed.ads.forEach((name, j) => {
      ads.push({
        id: `a${i}-${j}`,
        name,
        sub: seed.adSets[Math.min(j, seed.adSets.length - 1)],
        status: seed.status,
        spend: adSplit[0][j],
        impressions: adSplit[1][j],
        clicks: adSplit[2][j],
        conversions: adSplit[3][j],
      });
    });
  });

  return { campaigns, adSets, ads };
}

const LINKEDIN_SEEDS: CampaignSeed[] = [
  {
    name: "ABM — Enterprise DACH",
    status: "ACTIVE",
    budget: 24000,
    w: [38, 38, 39, 42],
    adSets: ["Tier 1 — 5 000+ employees", "Tier 2 — 500-5 000 employees"],
    ads: ["Case study — Siemens", "Carousel — ROI in 90 days"],
  },
  {
    name: "Lead Gen — Ops leaders",
    status: "ACTIVE",
    budget: 18000,
    w: [29, 29, 30, 35],
    adSets: ["Head of Ops — DACH", "Head of Ops — Benelux"],
    ads: ["Document — Ops playbook 2026", "Single image — Free audit"],
  },
  {
    name: "Retargeting — Pricing visitors",
    status: "ACTIVE",
    w: [20, 18, 23, 19],
    adSets: ["Pricing page — last 30 days"],
    ads: ["Video — 2-minute product tour"],
  },
  {
    name: "Thought leadership — Q3",
    status: "PAUSED",
    w: [13, 15, 8, 4],
    adSets: ["Broad — Tech decision makers"],
    ads: ["Document — State of Ops 2026"],
  },
  {
    name: "Always-on — Talent brand",
    status: "DRAFT",
    w: [0, 0, 0, 0],
    adSets: ["Employer brand — EMEA"],
    ads: ["Single image — We are hiring"],
  },
];

const REDDIT_SEEDS: CampaignSeed[] = [
  {
    name: "Acme — Awareness r/devops",
    status: "ACTIVE",
    budget: 4000,
    w: [44, 47, 42, 40],
    adSets: ["r/devops + r/sre", "r/programming"],
    ads: ["Promoted post — Why on-call breaks", "Image — Ship faster, page less"],
  },
  {
    name: "Acme — Free trial push",
    status: "ACTIVE",
    w: [35, 33, 38, 45],
    adSets: ["Retarget — Trial page"],
    ads: ["Promoted post — 14-day trial"],
  },
  {
    name: "Acme — Conversation ads",
    status: "PAUSED",
    w: [21, 20, 20, 15],
    adSets: ["Broad — Tech interests"],
    ads: ["Image — Join the thread"],
  },
  {
    name: "Acme — Subreddit test",
    status: "PAUSED",
    w: [0, 0, 0, 0],
    adSets: ["r/sysadmin test"],
    ads: ["Promoted post — Test creative"],
  },
];

const GOOGLE_SEEDS: CampaignSeed[] = [
  {
    name: "Search — Brand",
    status: "ENABLED",
    budget: 6000,
    w: [21, 33, 48, 46],
    adSets: ["Brand — exact", "Brand — phrase"],
    ads: ["RSA — Acme Corp official", "RSA — Acme Corp pricing"],
  },
  {
    name: "Search — Competitor",
    status: "ENABLED",
    budget: 12000,
    w: [41, 40, 33, 29],
    adSets: ["Competitor alternatives", "Competitor comparison"],
    ads: ["RSA — A better alternative", "RSA — Switch in a day"],
  },
  {
    name: "Performance Max — EMEA",
    status: "ENABLED",
    w: [30, 21, 16, 20],
    adSets: ["Asset group — EMEA"],
    ads: ["Video + image assets — EMEA"],
  },
  {
    name: "Display — Retargeting",
    status: "PAUSED",
    w: [8, 6, 3, 5],
    adSets: ["Site visitors — 30 days"],
    ads: ["Responsive display — Come back"],
  },
  {
    name: "Video — YouTube awareness",
    status: "PAUSED",
    w: [0, 0, 0, 0],
    adSets: ["In-stream — EMEA"],
    ads: ["Video — 30s brand spot"],
  },
];

type PlatformId = "linkedin" | "reddit" | "google_ads";

interface Platform {
  label: string;
  logo: React.ReactNode;
  accounts: number;
  conversionLabel: string;
  syncLabel: string;
  /** LinkedIn shows the sync button alone; the other panels prefix a run stamp. */
  lastSync: string | null;
  points: Point[];
  totals: Totals;
  hierarchy: { campaigns: Row[]; adSets: Row[]; ads: Row[] };
}

const PLATFORMS: Record<PlatformId, Platform> = (() => {
  const li = buildPoints(1, 25.8, 0.0064, 0.024, true);
  const rd = buildPoints(0.212, 8.4, 0.0045, 0.027, false);
  const ga = buildPoints(0.63, 61, 0.041, 0.019, false);
  const liTotals = sumPoints(li, true);
  const rdTotals = sumPoints(rd, false);
  const gaTotals = sumPoints(ga, false);
  return {
    linkedin: {
      label: "LinkedIn",
      logo: <LinkedInLogo size={16} />,
      accounts: 1,
      conversionLabel: "Leads",
      syncLabel: "Sync LinkedIn",
      lastSync: null,
      points: li,
      totals: liTotals,
      hierarchy: buildHierarchy(LINKEDIN_SEEDS, liTotals, "Acme Corp Ads"),
    },
    reddit: {
      label: "Reddit",
      logo: <RedditLogo size={16} />,
      accounts: 1,
      conversionLabel: "Signups",
      syncLabel: "Sync Reddit",
      lastSync: "8/7/2026, 6:15:04 AM",
      points: rd,
      totals: rdTotals,
      hierarchy: buildHierarchy(REDDIT_SEEDS, rdTotals, "Acme Corp Ads"),
    },
    google_ads: {
      label: "Google",
      logo: <GoogleLogo size={16} />,
      accounts: 1,
      conversionLabel: "Conversions",
      syncLabel: "Sync Google Ads",
      lastSync: "8/7/2026, 6:12:41 AM",
      points: ga,
      totals: gaTotals,
      hierarchy: buildHierarchy(GOOGLE_SEEDS, gaTotals, "Acme Corp Ads"),
    },
  };
})();

/* ------------------------------------------------------------------ */
/* Metric value + daily series, exactly as the app computes them       */
/* ------------------------------------------------------------------ */

function metricLabel(m: Metric, conversionLabel: string) {
  return m === "conversions" ? conversionLabel : METRIC_META[m].label;
}

function metricValue(m: Metric, t: Totals): string {
  switch (m) {
    case "spend":
      return formatMoney(t.spend);
    case "impressions":
      return formatNumber(t.impressions);
    case "reach":
      return t.reach ? formatNumber(t.reach) : "—";
    case "frequency":
      return t.reach ? `${(t.impressions / t.reach).toFixed(2)}×` : "—";
    case "clicks":
      return formatNumber(t.clicks);
    case "conversions":
      return formatNumber(t.conversions);
    case "videoViews":
      return t.videoViews != null ? formatNumber(t.videoViews) : "—";
    case "engagements":
      return t.engagements != null ? formatNumber(t.engagements) : "—";
    case "engagementRate":
      return t.engagements != null ? formatPct((t.engagements / t.impressions) * 100) : "—";
    case "ctr":
      return formatPct((t.clicks / t.impressions) * 100);
    case "cpc":
      return t.clicks ? formatMoney(t.spend / t.clicks) : "—";
    case "cpm":
      return t.impressions ? formatMoney((t.spend / t.impressions) * 1000) : "—";
    case "cpl":
      return t.conversions ? formatMoney(t.spend / t.conversions) : "—";
  }
}

function dailyValues(m: Metric, points: Point[]): number[] {
  return points.map((p) => {
    switch (m) {
      case "spend":
        return p.spend;
      case "impressions":
        return p.impressions;
      case "reach":
        return p.reach ?? 0;
      case "frequency":
        return p.reach ? p.impressions / p.reach : 0;
      case "clicks":
        return p.clicks;
      case "conversions":
        return p.conversions;
      case "videoViews":
        return p.videoViews ?? 0;
      case "engagements":
        return p.engagements ?? 0;
      case "engagementRate":
        return p.impressions ? ((p.engagements ?? 0) / p.impressions) * 100 : 0;
      case "ctr":
        return p.impressions ? (p.clicks / p.impressions) * 100 : 0;
      case "cpc":
        return p.clicks ? p.spend / p.clicks : 0;
      case "cpm":
        return p.impressions ? (p.spend / p.impressions) * 1000 : 0;
      case "cpl":
        return p.conversions ? p.spend / p.conversions : 0;
    }
  });
}

/* ================================================================== */
/* The screen                                                          */
/* ================================================================== */

export function DashboardDemo() {
  const [platform, setPlatform] = useState<PlatformId>("linkedin");
  const [cardMetrics, setCardMetrics] = useState<Metric[]>(DEFAULT_CARD_METRICS);
  const [chartMetrics, setChartMetrics] = useState<Metric[]>(["spend"]);

  const p = PLATFORMS[platform];

  const toggleChartMetric = (m: Metric) =>
    setChartMetrics((prev) =>
      prev.includes(m) ? (prev.length === 1 ? prev : prev.filter((x) => x !== m)) : [...prev, m],
    );

  const changeCardMetric = (index: number, next: Metric) => {
    const current = cardMetrics[index];
    if (next === current) return;
    setChartMetrics((prev) => {
      if (!prev.includes(current)) return prev;
      const rest = prev.filter((m) => m !== current);
      if (!rest.includes(next)) rest.push(next);
      return rest.length > 0 ? rest : [next];
    });
    setCardMetrics((prev) => prev.map((m, i) => (i === index ? next : m)));
  };

  // A card and its line on the chart share a colour; anything not on a card
  // falls back to its own metric colour.
  const metricColor = (m: Metric) => {
    const i = cardMetrics.indexOf(m);
    return i >= 0 ? cardColor(i) : METRIC_META[m].color;
  };

  const series: ChartSeries[] = chartMetrics.map((m) => ({
    key: m,
    label: metricLabel(m, p.conversionLabel),
    color: metricColor(m),
    kind: METRIC_META[m].kind,
    values: dailyValues(m, p.points),
  }));

  return (
    // The app is built for a desktop window. Rather than re-typesetting it for
    // the marketing frame, render it at that width and let the browser zoom it
    // down — every proportion stays 1:1 with the real product.
    <div className="flex min-h-[560px] w-full bg-sand-150 text-ink" style={{ zoom: 0.75 }}>
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* App header — the page title lives here, not in the page */}
        <header className="flex h-14 shrink-0 items-center gap-2 bg-sand-150 px-4">
          <h1 className="truncate text-heading text-ink">Dashboard</h1>
        </header>

        <main className="min-w-0 flex-1">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="mt-1 text-[14px] leading-5 text-ink-secondary">
                Overview of the campaigns assigned to this workspace.
              </p>
              <OutlineButton>
                <Icon icon={Calendar01Icon} size={16} />
                {RANGE_LABEL}
              </OutlineButton>
            </div>

            <div>
              {/* Platform tabs */}
              <div className="inline-flex w-fit items-center justify-center rounded-lg border border-line-subtle/60 bg-sand-150 p-0.5 text-[12px]">
                {(Object.keys(PLATFORMS) as PlatformId[]).map((id) => (
                  <button
                    key={id}
                    onClick={() => setPlatform(id)}
                    className={cn(
                      "inline-flex items-center rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                      platform === id
                        ? "bg-surface text-ink shadow-float"
                        : "text-ink-secondary hover:text-ink",
                    )}
                  >
                    {PLATFORMS[id].logo}
                    <span className="ml-2">{PLATFORMS[id].label}</span>
                    <span className="ml-2 rounded-md bg-ink/10 px-1.5 text-[11px] leading-4 text-ink">
                      {PLATFORMS[id].accounts}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-2 flex flex-col gap-6">
                {/* Sync row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {p.lastSync ? (
                    <div className="text-[12px] text-ink-secondary">
                      Last sync: {p.lastSync} · OK
                    </div>
                  ) : (
                    <span />
                  )}
                  <OutlineButton>
                    <Icon icon={RefreshIcon} size={14} />
                    {p.syncLabel}
                  </OutlineButton>
                </div>

                {/* Configurable KPI cards */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {cardMetrics.map((metric, index) => (
                    <MetricCard
                      key={index}
                      index={index}
                      metric={metric}
                      metrics={cardMetrics}
                      totals={p.totals}
                      conversionLabel={p.conversionLabel}
                      active={chartMetrics.includes(metric)}
                      onToggle={() => toggleChartMetric(metric)}
                      onChange={(next) => changeCardMetric(index, next)}
                    />
                  ))}
                </div>

                {/* Daily performance */}
                <div className="rounded-md border border-line-subtle bg-surface p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-title text-ink">Daily performance</h3>
                    <div className="flex flex-wrap items-center gap-3">
                      {series.map((s) => (
                        <span
                          key={s.key}
                          className="inline-flex items-center gap-1.5 text-[12px] text-ink-secondary"
                        >
                          <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                          {s.label}
                        </span>
                      ))}
                    </div>
                  </div>
                  <PerformanceChart days={DAY_LABELS} series={series} height={240} />
                </div>

                <CampaignExplorer
                  key={platform}
                  hierarchy={p.hierarchy}
                  conversionLabel={p.conversionLabel}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

const WORKSPACE_NAV = [
  { icon: DashboardSquare01Icon, label: "Dashboard", active: true },
  { icon: Wallet01Icon, label: "Budget planning" },
];
const ABM_NAV = [
  { icon: Building03Icon, label: "Companies" },
  { icon: Target01Icon, label: "Campaigns" },
  { icon: TradeUpIcon, label: "ABM Movements" },
  { icon: UserMultipleIcon, label: "Leads" },
];

function AppSidebar() {
  const [tab, setTab] = useState<"home" | "notifications">("home");

  return (
    <div className="hidden w-[268px] shrink-0 p-3 pr-0 md:block">
      <div className="flex h-full flex-col rounded-lg border border-line-subtle bg-surface shadow-float">
        {/* Workspace switcher */}
        <div className="flex flex-row items-center justify-between gap-2 border-b border-line-subtle px-2 py-3">
          <button className="flex h-10 min-w-0 flex-1 items-center justify-between gap-2 rounded-md px-1 text-left hover:bg-sand-150">
            <span className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-inverse text-[12px] font-bold text-ink-inverse">
                {WORKSPACE[0]}
              </span>
              <span className="truncate text-[14px] font-semibold text-sand-800">{WORKSPACE}</span>
            </span>
            <Icon icon={UnfoldMoreIcon} size={16} className="shrink-0 text-ink-secondary" />
          </button>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-secondary">
            <Icon icon={SidebarLeftIcon} size={16} />
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-2">
          {/* Home / Signals — the active tab shows its label, the other collapses */}
          <div className="flex items-center justify-start gap-1 px-2 pt-2">
            <SidebarTab
              active={tab === "home"}
              onClick={() => setTab("home")}
              icon={Home01Icon}
              label="Home"
            />
            <SidebarTab
              active={tab === "notifications"}
              onClick={() => setTab("notifications")}
              icon={Notification03Icon}
              label="Signals"
              count={3}
            />
          </div>

          {tab === "notifications" ? (
            <NotificationsFeed />
          ) : (
            <>
              <div className="flex w-full min-w-0 flex-col p-2">
                <SidebarItem icon={SparklesIcon} label="Overview" />
              </div>

              <SidebarGroup label="Workspace" items={WORKSPACE_NAV} />
              <SidebarGroup label="ABM" items={ABM_NAV} />
              <SidebarGroup label="Insights" items={[{ icon: BarChartIcon, label: "Insights" }]} />

              <div className="mt-auto flex w-full min-w-0 flex-col p-2">
                <SidebarItem label="Winday CRM" external />
                <SidebarItem label="Winday Knowledge Graph" external />
              </div>
            </>
          )}
        </div>

        {/* Theme toggle */}
        <div className="border-t border-line-subtle px-3 py-3">
          <div className="inline-flex w-full items-center rounded-lg border border-line-subtle/60 bg-sand-150 p-0.5 text-[12px]">
            {[Sun03Icon, Moon02Icon, ComputerIcon].map((icon, i) => (
              <span
                key={i}
                className={cn(
                  "flex flex-1 items-center justify-center rounded-md py-1 font-medium",
                  i === 0 ? "bg-surface text-ink shadow-float" : "text-ink-secondary",
                )}
              >
                <Icon icon={icon} size={14} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarTab({
  active,
  onClick,
  icon,
  label,
  count = 0,
}: {
  active: boolean;
  onClick: () => void;
  icon: any;
  label: string;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex items-center rounded-md text-[12px] font-medium transition-all duration-200 ease-out",
        active
          ? "bg-sand-150 px-2 py-1.5 text-sand-800"
          : "p-1.5 text-ink-secondary hover:bg-sand-150/50 hover:text-sand-800",
      )}
    >
      <Icon icon={icon} size={16} />
      <span
        className={cn(
          "flex items-center gap-1.5 overflow-hidden whitespace-nowrap transition-all duration-200 ease-out",
          active ? "ml-1.5 max-w-32 opacity-100" : "ml-0 max-w-0 opacity-0",
        )}
      >
        <span>{label}</span>
        {count > 0 && (
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-inverse px-1 text-[10px] font-semibold text-ink-inverse">
            {count}
          </span>
        )}
      </span>
      {count > 0 && !active && (
        <span className="absolute -right-1 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-inverse px-0.5 text-[9px] font-semibold text-ink-inverse">
          {count}
        </span>
      )}
    </button>
  );
}

function SidebarGroup({
  label,
  items,
}: {
  label: string;
  items: { icon: any; label: string; active?: boolean }[];
}) {
  return (
    <div className="relative flex w-full min-w-0 flex-col p-2">
      <div className="flex h-8 shrink-0 items-center rounded-md px-2 text-[12px] font-medium text-sand-800/70">
        {label}
      </div>
      <div className="flex w-full min-w-0 flex-col gap-1">
        {items.map((it) => (
          <SidebarItem key={it.label} icon={it.icon} label={it.label} active={it.active} />
        ))}
      </div>
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  active,
  external,
}: {
  icon?: any;
  label: string;
  active?: boolean;
  external?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex h-8 w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-[14px] text-sand-800 transition-colors hover:bg-sand-150",
        active && "bg-sand-150 font-medium text-ink",
      )}
    >
      {icon && <Icon icon={icon} size={16} />}
      <span className="truncate">{label}</span>
      {external && (
        <Icon icon={ArrowUpRight01Icon} size={16} className="ml-auto text-ink-secondary" />
      )}
    </span>
  );
}

const SIGNALS = [
  { title: "CPL up 34% on LinkedIn", body: "Lead Gen — Ops leaders · last 7 days" },
  { title: "Budget pacing at 112%", body: "Google Ads · Search — Competitor" },
  { title: "3 new companies in Hot tier", body: "ABM · Acme Corp" },
];

function NotificationsFeed() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-1 p-2">
      {SIGNALS.map((s) => (
        <div key={s.title} className="rounded-md p-2 hover:bg-sand-150">
          <div className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            <div className="min-w-0">
              <div className="truncate text-[13px] font-medium text-sand-800">{s.title}</div>
              <div className="truncate text-[11px] text-ink-secondary">{s.body}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* KPI card                                                            */
/* ------------------------------------------------------------------ */

function MetricCard({
  index,
  metric,
  metrics,
  totals,
  conversionLabel,
  active,
  onToggle,
  onChange,
}: {
  index: number;
  metric: Metric;
  metrics: Metric[];
  totals: Totals;
  conversionLabel: string;
  active: boolean;
  onToggle: () => void;
  onChange: (m: Metric) => void;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const accent = cardColor(index);
  // No two cards may show the same metric.
  const usedByOthers = new Set(metrics.filter((_, j) => j !== index));
  const options = DASHBOARD_METRICS.filter((m) => m === metric || !usedByOthers.has(m));

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <div
      className={cn(
        "relative rounded-md border bg-surface transition-all",
        active ? "border-transparent" : "border-line-subtle",
      )}
      style={active ? { boxShadow: `0 0 0 2px ${accent}`, borderColor: "transparent" } : undefined}
    >
      <div className="absolute right-2 top-2" ref={menuRef}>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={`Change metric (currently ${metricLabel(metric, conversionLabel)})`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-ink-secondary transition-colors hover:bg-ink/5 hover:text-ink"
        >
          <Icon icon={ArrowDown01Icon} size={16} />
        </button>
        {open && (
          <div className="absolute right-0 z-30 mt-1 max-h-56 w-44 overflow-auto rounded-md border border-line-subtle bg-surface p-1 shadow-overlay">
            {options.map((m) => (
              <button
                key={m}
                onClick={() => {
                  onChange(m);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-[13px] hover:bg-sand-150"
              >
                <span className="w-4 shrink-0 text-ink">
                  {m === metric && <Icon icon={Tick02Icon} size={14} />}
                </span>
                {metricLabel(m, conversionLabel)}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={onToggle}
        className="block w-full cursor-pointer rounded-md p-5 pr-11 text-left"
      >
        <span className="flex items-center gap-2">
          {/* The icon always carries the card's fixed colour, so each card keeps
              its identity whatever metric it shows. */}
          <span style={{ color: accent }} className="flex">
            <Icon icon={METRIC_META[metric].icon} size={16} />
          </span>
          <span className="text-[12px] font-medium uppercase tracking-wide text-ink-secondary">
            {metricLabel(metric, conversionLabel)}
          </span>
        </span>
        <span className="mt-3 block text-[24px] font-medium leading-[30px] tracking-[-0.01em] tabular text-ink">
          {metricValue(metric, totals)}
        </span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Campaign explorer                                                   */
/* ------------------------------------------------------------------ */

type Level = "campaigns" | "adSets" | "ads";

function CampaignExplorer({
  hierarchy,
  conversionLabel,
}: {
  hierarchy: { campaigns: Row[]; adSets: Row[]; ads: Row[] };
  conversionLabel: string;
}) {
  const [level, setLevel] = useState<Level>("campaigns");
  const [hideZeroSpend, setHideZeroSpend] = useState(true);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const visible = (rows: Row[]) => rows.filter((r) => !hideZeroSpend || r.spend > 0);
  const rows = visible(hierarchy[level]).slice().sort((a, b) => b.spend - a.spend);

  const total = rows.reduce((s, r) => s + r.spend, 0);
  const maxPct = rows.reduce((m, r) => Math.max(m, total > 0 ? (r.spend / total) * 100 : 0), 0);

  const toggle = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const allChecked = rows.length > 0 && rows.every((r) => checked.has(r.id));

  const tabs: { id: Level; label: string }[] = [
    { id: "campaigns", label: `Campaigns (${visible(hierarchy.campaigns).length})` },
    { id: "adSets", label: `Ad sets (${visible(hierarchy.adSets).length})` },
    { id: "ads", label: `Ads (${visible(hierarchy.ads).length})` },
  ];

  return (
    <div className="rounded-md border border-line-subtle bg-surface p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-title text-ink">Campaign explorer</h3>
          <p className="text-[12px] text-ink-secondary">Check rows to filter the KPIs and chart.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHideZeroSpend((v) => !v)}
            className="flex select-none items-center gap-2 whitespace-nowrap text-[12px] text-ink-secondary"
            title="Hide campaigns with no spend over the selected period"
          >
            <span
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border-2 border-transparent shadow-float transition-colors",
                hideZeroSpend ? "bg-inverse" : "bg-line",
              )}
            >
              <span
                className={cn(
                  "block h-4 w-4 rounded-full bg-surface shadow-overlay transition-transform",
                  hideZeroSpend ? "translate-x-4" : "translate-x-0",
                )}
              />
            </span>
            With spend
          </button>
          <span className="flex h-8 w-[150px] items-center justify-between rounded-md border border-line bg-transparent px-3 text-[12px] text-ink shadow-float">
            All statuses
            <Icon icon={ArrowDown01Icon} size={16} className="opacity-50" />
          </span>
        </div>
      </div>

      {checked.size > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px]">
          <span className="rounded-sm bg-ink/15 px-2.5 py-0.5 font-semibold text-ink">
            {checked.size} selected — filtered KPIs
          </span>
          <button
            onClick={() => setChecked(new Set())}
            className="rounded-md px-2 py-0.5 text-ink-secondary hover:text-ink"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Level tabs */}
      <div className="inline-flex w-fit items-center justify-center rounded-lg border border-line-subtle/60 bg-sand-150 p-0.5 text-[12px]">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setLevel(t.id)}
            className={cn(
              "inline-flex items-center rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
              level === t.id
                ? "bg-surface text-ink shadow-float"
                : "text-ink-secondary hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-sm border border-line-subtle">
        <table className="table-dividers w-full text-[13px]">
          <thead className="border-b border-line-subtle bg-sand-150/40">
            <tr>
              <th className="w-10 px-3 py-2">
                <CheckBox
                  checked={allChecked}
                  onToggle={() =>
                    setChecked(allChecked ? new Set() : new Set(rows.map((r) => r.id)))
                  }
                />
              </th>
              <HeadCell align="left" className="min-w-[160px]" sorted={false}>
                {level === "campaigns" ? "Campaign" : level === "adSets" ? "Ad set" : "Ad"}
              </HeadCell>
              <th className="whitespace-nowrap px-3 py-2 text-left text-[11px] font-medium uppercase tracking-wide text-ink-secondary">
                <span className="flex items-center gap-1">
                  <span className="inline-flex items-center gap-1 text-ink">
                    % of total
                    <Icon icon={ArrowDown01Icon} size={12} />
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-md px-1 py-0.5 text-[11px] font-normal normal-case text-ink-secondary">
                    Spend
                    <Icon icon={ArrowDown01Icon} size={12} />
                  </span>
                </span>
              </th>
              <HeadCell align="left" sorted={false}>
                Status
              </HeadCell>
              {level === "campaigns" && (
                <>
                  <HeadCell sorted={false}>Ad sets</HeadCell>
                  <HeadCell sorted={false}>Ads</HeadCell>
                </>
              )}
              <HeadCell sorted={false}>Impr.</HeadCell>
              <HeadCell sorted={false}>Clicks</HeadCell>
              <HeadCell sorted={false}>CTR</HeadCell>
              <HeadCell sorted>Spend</HeadCell>
              {level === "adSets" && <HeadCell sorted={false}>CPC</HeadCell>}
              <HeadCell sorted={false}>{conversionLabel}</HeadCell>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            {rows.map((r) => {
              const pct = total > 0 ? (r.spend / total) * 100 : 0;
              const ctr = r.impressions > 0 ? (r.clicks / r.impressions) * 100 : 0;
              return (
                <tr key={r.id} className="group cursor-pointer hover:bg-sand-150/50">
                  <td className="w-10 px-3 py-2.5">
                    <CheckBox checked={checked.has(r.id)} onToggle={() => toggle(r.id)} />
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-3">
                      {level === "ads" && (
                        <span className="flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-sand-150 text-ink-muted">
                          <Icon icon={Image01Icon} size={18} />
                        </span>
                      )}
                      {/* A definite width here is what gives the column its own
                          size and lets the long names truncate instead of
                          pushing the numeric columns off the card. */}
                      <span className={cn("block", level === "ads" ? "w-[150px]" : "w-[196px]")}>
                        <span className="block truncate font-medium text-ink group-hover:text-brand-text">
                          {r.name}
                        </span>
                        <span className="block truncate text-[11px] text-ink-secondary">
                          {r.sub}
                        </span>
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-11 shrink-0 text-left text-[12px] tabular text-ink">
                        {pct >= 10 ? pct.toFixed(0) : pct.toFixed(1)}%
                      </span>
                      <span className="block h-1.5 w-16 overflow-hidden rounded bg-sand-150">
                        <span
                          className="block h-full rounded bg-info"
                          style={{ width: `${maxPct > 0 ? Math.max(2, (pct / maxPct) * 100) : 0}%` }}
                        />
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <StatusBadge status={r.status} />
                  </td>
                  {level === "campaigns" && (
                    <>
                      <td className="px-3 py-2.5 text-right tabular">{r.adSets}</td>
                      <td className="px-3 py-2.5 text-right tabular">{r.ads}</td>
                    </>
                  )}
                  <td className="px-3 py-2.5 text-right tabular">{formatNumber(r.impressions)}</td>
                  <td className="px-3 py-2.5 text-right tabular">{formatNumber(r.clicks)}</td>
                  <td className="px-3 py-2.5 text-right tabular text-ink-secondary">
                    {formatPct(ctr)}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular">{formatMoney(r.spend)}</td>
                  {level === "adSets" && (
                    <td className="px-3 py-2.5 text-right tabular">
                      {r.clicks ? formatMoney(r.spend / r.clicks) : "—"}
                    </td>
                  )}
                  <td className="px-3 py-2.5 text-right tabular">{formatNumber(r.conversions)}</td>
                  <td className="px-3 py-2.5 text-right">
                    <Icon
                      icon={ArrowRight01Icon}
                      size={16}
                      className="inline text-ink-muted group-hover:text-brand-text"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function OutlineButton({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-8 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-line bg-surface px-3 text-[12px] font-medium text-ink shadow-float transition-colors hover:bg-sand-150">
      {children}
    </span>
  );
}

function HeadCell({
  children,
  align = "right",
  sorted,
  className,
}: {
  children: React.ReactNode;
  align?: "left" | "right";
  sorted: boolean;
  className?: string;
}) {
  return (
    <th
      className={cn(
        "select-none px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-secondary",
        align === "right" ? "text-right" : "text-left",
        className,
      )}
    >
      <span
        className={cn(
          "flex w-full items-center gap-1",
          align === "right" ? "justify-end" : "justify-between",
        )}
      >
        <span>{children}</span>
        <span className="inline-flex shrink-0 flex-col -space-y-1 leading-none" aria-hidden="true">
          <Icon icon={ArrowUp01Icon} size={12} className="text-ink-muted/40" />
          <Icon
            icon={ArrowDown01Icon}
            size={12}
            className={sorted ? "text-ink" : "text-ink-muted/40"}
          />
        </span>
      </span>
    </th>
  );
}

function CheckBox({ checked, onToggle }: { checked: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label="Select row"
      className={cn(
        "grid h-4 w-4 shrink-0 place-content-center rounded-xs border border-inverse shadow-float",
        checked && "bg-inverse text-ink-inverse",
      )}
    >
      {checked && <Icon icon={Tick02Icon} size={12} />}
    </button>
  );
}

/** The app's single source of truth for advertising status tags. */
const STATUS_TONES: Record<string, string> = {
  ACTIVE: "active",
  ENABLED: "active",
  PAUSED: "paused",
  DRAFT: "neutral",
};

function StatusBadge({ status }: { status: string }) {
  const tone = STATUS_TONES[status] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2.5 py-0.5 text-[10px] font-medium",
        tone === "active"
          ? "border-fern-600/40 bg-fern-200 text-fern-800"
          : "border-sand-500/40 bg-sand-200 text-sand-700",
      )}
    >
      {status}
    </span>
  );
}
