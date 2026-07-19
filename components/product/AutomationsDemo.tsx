"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import {
  Wallet01Icon,
  FlashIcon,
  RefreshIcon,
  Notification01Icon,
} from "@hugeicons/core-free-icons";

type Rule = {
  id: string;
  icon: any;
  when: string;
  then: string;
  on: boolean;
};

const RULES: Rule[] = [
  { id: "r1", icon: Wallet01Icon, when: "Projection > 110%", then: "Pause the campaign & notify me", on: true },
  { id: "r2", icon: RefreshIcon, when: "CPL > $500 for 3 days", then: "Lower daily budget by 20%", on: true },
  { id: "r3", icon: Notification01Icon, when: "New lead is created", then: "Push it to the CRM", on: false },
  { id: "r4", icon: FlashIcon, when: "Every Monday, 9:00", then: "Send the weekly report", on: true },
];

export function AutomationsDemo() {
  const [rules, setRules] = useState(RULES);
  const active = rules.filter((r) => r.on).length;

  return (
    <div className="w-full p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[15px] font-semibold">Automations</span>
        <span className="text-[12px] text-ink-muted">
          <span className="font-medium text-ink">{active}</span> running
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {rules.map((r) => (
          <div
            key={r.id}
            className={cn(
              "flex items-center gap-3 rounded-md border p-3 transition-colors",
              r.on ? "border-line-subtle bg-surface" : "border-line-subtle bg-surface-raised/60",
            )}
          >
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                r.on ? "bg-brand-subtle text-brand" : "bg-surface-inset text-ink-muted",
              )}
            >
              <Icon icon={r.icon} size={16} />
            </span>
            <div className="min-w-0 flex-1 text-[13px] leading-5">
              <span className="text-ink-muted">When </span>
              <span className="font-medium text-ink">{r.when}</span>
              <span className="text-ink-muted"> → </span>
              <span className={r.on ? "text-ink" : "text-ink-secondary"}>{r.then}</span>
            </div>
            <button
              role="switch"
              aria-checked={r.on}
              aria-label={`Toggle rule: ${r.when}`}
              onClick={() =>
                setRules((rs) =>
                  rs.map((x) => (x.id === r.id ? { ...x, on: !x.on } : x)),
                )
              }
              className={cn(
                "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                r.on ? "bg-brand" : "bg-line-strong",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all",
                  r.on ? "left-4" : "left-0.5",
                )}
              />
            </button>
          </div>
        ))}
      </div>

      <button className="mt-3 w-full rounded-md border border-dashed border-line-default py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-surface-hover">
        + New automation
      </button>
    </div>
  );
}
