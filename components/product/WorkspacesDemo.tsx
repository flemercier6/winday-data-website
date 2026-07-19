"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { Pill } from "@/components/ui/Pill";
import { LinkedInLogo, GoogleLogo, RedditLogo, MetaLogo } from "@/components/brand/PlatformLogos";
import { cn } from "@/lib/utils";
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import type { PacingStatus } from "./atoms";

type WS = {
  id: string;
  name: string;
  color: string;
  plan: string;
  platforms: ("linkedin" | "google" | "reddit" | "meta")[];
  spend: string;
  leads: string;
  pacing: PacingStatus;
  pacingLabel: string;
};

const WORKSPACES: WS[] = [
  { id: "linkup", name: "Linkup", color: "#3670b2", plan: "3 platforms", platforms: ["linkedin", "reddit", "google"], spend: "$7,475", leads: "17", pacing: "nominal", pacingLabel: "On track" },
  { id: "modjo", name: "Modjo", color: "#4e7358", plan: "2 platforms", platforms: ["linkedin", "google"], spend: "$21,300", leads: "63", pacing: "over", pacingLabel: "Overspend" },
  { id: "tla", name: "TLA UK", color: "#b5893c", plan: "1 platform", platforms: ["linkedin"], spend: "$4,210", leads: "9", pacing: "under", pacingLabel: "Underspend" },
  { id: "bulldozer", name: "Bulldozer", color: "#7c4a6b", plan: "4 platforms", platforms: ["linkedin", "google", "reddit", "meta"], spend: "$38,900", leads: "128", pacing: "nominal", pacingLabel: "On track" },
];

const logoFor = (p: string) => {
  const s = 13;
  if (p === "linkedin") return <LinkedInLogo size={s} />;
  if (p === "google") return <GoogleLogo size={s} />;
  if (p === "reddit") return <RedditLogo size={s} />;
  return <MetaLogo size={s} />;
};

export function WorkspacesDemo() {
  const [sel, setSel] = useState(WORKSPACES[0].id);
  const ws = WORKSPACES.find((w) => w.id === sel)!;

  return (
    <div className="grid w-full grid-cols-1 sm:grid-cols-[210px_1fr]">
      {/* Switcher list */}
      <div className="border-b border-line-subtle p-2.5 sm:border-b-0 sm:border-r">
        <div className="mb-2 flex items-center gap-2 rounded-md border border-line-subtle bg-surface px-2.5 py-1.5 text-[12px] text-ink-muted">
          <Icon icon={Search01Icon} size={13} />
          Switch workspace…
        </div>
        <div className="flex flex-col gap-0.5">
          {WORKSPACES.map((w) => (
            <button
              key={w.id}
              onClick={() => setSel(w.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors",
                sel === w.id ? "bg-surface shadow-float" : "hover:bg-surface",
              )}
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded text-[11px] font-semibold text-white"
                style={{ backgroundColor: w.color }}
              >
                {w.name[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium text-ink">{w.name}</span>
                <span className="block text-[11px] text-ink-muted">{w.plan}</span>
              </span>
              {sel === w.id && (
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Selected workspace summary */}
      <motion.div
        key={ws.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-3.5 p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-md text-[14px] font-semibold text-white"
              style={{ backgroundColor: ws.color }}
            >
              {ws.name[0]}
            </span>
            <div>
              <div className="text-[15px] font-semibold text-ink">{ws.name}</div>
              <div className="flex items-center gap-1">
                {ws.platforms.map((p) => (
                  <span key={p}>{logoFor(p)}</span>
                ))}
              </div>
            </div>
          </div>
          <Pill tone={ws.pacing === "over" ? "warning" : ws.pacing === "under" ? "danger" : "success"} dot>
            {ws.pacingLabel}
          </Pill>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Spend · MTD" value={ws.spend} />
          <MiniStat label="Leads · MTD" value={ws.leads} />
        </div>

        <div className="rounded-md border border-line-subtle bg-surface p-3">
          <div className="mb-2 text-[11px] font-medium uppercase tracking-wide text-ink-muted">
            Assigned platforms
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ws.platforms.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-subtle bg-surface-raised px-2.5 py-1 text-[12px] font-medium capitalize"
              >
                {logoFor(p)}
                {p}
              </span>
            ))}
          </div>
        </div>

        <button className="mt-auto flex items-center justify-center gap-1.5 rounded-md border border-line-subtle bg-surface py-2 text-[13px] font-medium hover:bg-surface-hover">
          Open {ws.name} cockpit
          <Icon icon={ArrowRight01Icon} size={15} />
        </button>
      </motion.div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line-subtle bg-surface p-3">
      <div className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
        {label}
      </div>
      <div className="mt-0.5 text-[20px] font-medium tabular text-ink">{value}</div>
    </div>
  );
}
