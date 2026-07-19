"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";
import {
  Wallet01Icon,
  Analytics02Icon,
  Notification01Icon,
  Target01Icon,
} from "@hugeicons/core-free-icons";

type Sig = {
  type: "Overspend" | "Saturation" | "Tracking" | "Delivery";
  icon: any;
  title: string;
  ws: string;
  tone: "warning" | "danger" | "cold";
  time: string;
};

const SIGNALS: Sig[] = [
  { type: "Overspend", icon: Wallet01Icon, title: "LinkedIn Ads projected at 109% of budget", ws: "Linkup", tone: "warning", time: "12m" },
  { type: "Tracking", icon: Analytics02Icon, title: "Conversions dropped to 0 for 48h", ws: "Modjo", tone: "danger", time: "1h" },
  { type: "Saturation", icon: Target01Icon, title: "Frequency above 4.0 on ABM — DACH", ws: "Bulldozer", tone: "warning", time: "3h" },
  { type: "Delivery", icon: Notification01Icon, title: "Reddit Ads pacing at 73% — under budget", ws: "Linkup", tone: "cold", time: "5h" },
];

const FILTERS = ["All", "Overspend", "Tracking", "Saturation", "Delivery"] as const;

export function SignalsDemo() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = SIGNALS.filter((s) => filter === "All" || s.type === filter);

  return (
    <div className="w-full p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[15px] font-semibold">Signals</span>
        <Pill tone="neutral">{shown.length} active</Pill>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors",
              filter === f
                ? "border-ink/15 bg-surface-inset text-ink"
                : "border-line-subtle bg-surface text-ink-secondary hover:bg-surface-hover",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {shown.map((s) => (
          <motion.div
            key={s.title}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-3 rounded-md border border-line-subtle bg-surface p-3"
          >
            <span
              className={cn(
                "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                s.tone === "danger" && "bg-clay-100 text-clay-700",
                s.tone === "warning" && "bg-ochre-100 text-ochre-700",
                s.tone === "cold" && "bg-slate-100 text-slate-700",
              )}
            >
              <Icon icon={s.icon} size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Pill tone={s.tone}>{s.type}</Pill>
                <span className="text-[11px] text-ink-muted">{s.ws}</span>
                <span className="ml-auto text-[11px] text-ink-muted">{s.time}</span>
              </div>
              <p className="mt-1 text-[13px] text-ink">{s.title}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
