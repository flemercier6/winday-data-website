"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { PacingRow, type PacingStatus } from "./atoms";
import { LinkedInLogo, GoogleLogo, RedditLogo } from "@/components/brand/PlatformLogos";
import { eur } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";

const PROJECTED = { li: 32700, gg: 7920, rd: 2190 };
const SPENT = { li: 9840, gg: 2310, rd: 640 };

function statusOf(proj: number): PacingStatus {
  if (proj >= 105) return "over";
  if (proj < 85) return "under";
  return "nominal";
}

export function BudgetPlannerDemo() {
  const [liBudget, setLiBudget] = useState(30000);
  const [mode, setMode] = useState<"quick" | "month">("quick");
  const [apply, setApply] = useState("upcoming");
  const [toast, setToast] = useState(false);

  const liProj = Math.round((PROJECTED.li / liBudget) * 100);
  const ggProj = Math.round((PROJECTED.gg / 8000) * 100);
  const rdProj = Math.round((PROJECTED.rd / 3000) * 100);

  const save = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2200);
  };

  return (
    <div className="relative w-full">
      {/* Pacing card */}
      <div className="border-b border-line-subtle p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[15px] font-semibold">Budget pacing — July</span>
          <span className="text-[11px] text-ink-muted">Day 10 / 31 · 32%</span>
        </div>
        <div className="flex flex-col gap-3.5 rounded-md border border-line-subtle bg-surface p-4">
          <PacingRow
            label="LinkedIn Ads"
            logo={<LinkedInLogo size={14} />}
            spent={eur(SPENT.li)}
            budget={eur(liBudget)}
            projection={liProj}
            status={statusOf(liProj)}
          />
          <PacingRow
            label="Google Ads"
            logo={<GoogleLogo size={14} />}
            spent={eur(SPENT.gg)}
            budget={eur(8000)}
            projection={ggProj}
            status={statusOf(ggProj)}
          />
          <PacingRow
            label="Reddit Ads"
            logo={<RedditLogo size={14} />}
            spent={eur(SPENT.rd)}
            budget={eur(3000)}
            projection={rdProj}
            status={statusOf(rdProj)}
          />
        </div>
        <p className="mt-3 text-[12px] leading-5 text-ink-muted">
          Projection is your run-rate to month-end.{" "}
          <span className="text-ochre-700">Over 105%</span> flags an overspend,{" "}
          <span className="text-clay-700">under 85%</span> a delivery gap.
        </p>
      </div>

      {/* Configure panel */}
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div>
          <div className="text-[14px] font-semibold">Configure budget</div>
          <div className="text-[12px] text-ink-muted">LinkedIn Ads · July 2026</div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-4 border-b border-line-subtle">
          {[
            { id: "quick", label: "Quick" },
            { id: "month", label: "Month by month" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setMode(t.id as "quick" | "month")}
              className={cn(
                "-mb-px border-b-2 pb-2 text-[13px] font-medium transition-colors",
                mode === t.id
                  ? "border-ink text-ink"
                  : "border-transparent text-ink-muted hover:text-ink-secondary",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Monetary field (value in brand blue per DS §9) */}
        <label className="block">
          <span className="mb-1 block text-[12px] font-medium text-ink-secondary">
            Monthly budget
          </span>
          <div className="flex items-center gap-2 rounded-md border border-line-default bg-surface px-3 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25">
            <input
              type="range"
              min={12000}
              max={48000}
              step={1000}
              value={liBudget}
              onChange={(e) => setLiBudget(Number(e.target.value))}
              className="win-range flex-1"
              aria-label="Monthly budget"
            />
            <span className="w-24 py-2 text-right text-[14px] font-medium tabular text-brand-text">
              {eur(liBudget)}
            </span>
          </div>
        </label>

        {/* Apply-to radios */}
        <div>
          <span className="mb-1.5 block text-[12px] font-medium text-ink-secondary">
            Apply to
          </span>
          <div className="flex flex-col gap-1">
            {[
              { id: "upcoming", label: "All upcoming months" },
              { id: "remaining", label: "Remaining months (Jul → Dec)" },
              { id: "this", label: "This month only" },
            ].map((o) => (
              <button
                key={o.id}
                onClick={() => setApply(o.id)}
                className="flex items-center gap-2 text-left text-[13px]"
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                    apply === o.id ? "border-brand" : "border-line-strong",
                  )}
                >
                  {apply === o.id && <span className="h-2 w-2 rounded-full bg-brand" />}
                </span>
                <span className={apply === o.id ? "text-ink" : "text-ink-secondary"}>
                  {o.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-end gap-2 pt-1">
          <button className="rounded-md px-3 py-2 text-[13px] font-medium text-ink-secondary hover:bg-surface-hover">
            Cancel
          </button>
          <button
            onClick={save}
            className="rounded-md bg-inverse px-3.5 py-2 text-[13px] font-medium text-ink-inverse transition-opacity hover:opacity-90"
          >
            Set budget
          </button>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-inverse px-3.5 py-2 text-[13px] font-medium text-ink-inverse shadow-modal"
          >
            <Icon icon={CheckmarkCircle02Icon} size={15} className="text-sage-300" />
            Budget applied
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
