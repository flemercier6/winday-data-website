"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import {
  SparklesIcon,
  ArrowUp01Icon,
} from "@hugeicons/core-free-icons";

type Answer = {
  q: string;
  thinking: string;
  render: React.ReactNode;
};

const ANSWERS: Answer[] = [
  {
    q: "How is Linkup pacing this month?",
    thinking: "Reading budget_pacing · Linkup · July",
    render: (
      <div className="space-y-2">
        <p>
          Linkup is <strong className="text-ink">on track overall</strong> at day 10/31.
          LinkedIn is running hot:
        </p>
        <div className="rounded-md border border-line-subtle bg-surface p-2.5 text-[12px]">
          {[
            ["LinkedIn Ads", "proj. 109%", "text-ochre-700"],
            ["Google Ads", "proj. 99%", "text-brand-text"],
            ["Reddit Ads", "proj. 73%", "text-clay-700"],
          ].map(([a, b, c]) => (
            <div key={a} className="flex justify-between py-0.5">
              <span className="text-ink-secondary">{a}</span>
              <span className={cn("font-medium tabular", c)}>{b}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    q: "Which campaign drove the most leads?",
    thinking: "Querying campaigns · order by leads · 30d",
    render: (
      <p>
        <strong className="text-ink">Lead magnet Batch 3</strong> drove{" "}
        <strong className="text-ink">11 leads</strong> at a{" "}
        <strong className="text-ink">$289 CPL</strong> — 34% below the account
        average. It&apos;s your most efficient line this period.
      </p>
    ),
  },
  {
    q: "Compare CPL across my workspaces.",
    thinking: "Aggregating CPL · all workspaces",
    render: (
      <div className="overflow-hidden rounded-md border border-line-subtle bg-surface text-[12px]">
        {[
          ["Linkup", "$439", "text-ink"],
          ["Modjo", "$338", "text-success"],
          ["TLA UK", "$468", "text-danger"],
          ["Bulldozer", "$304", "text-success"],
        ].map(([a, b, c], i) => (
          <div
            key={a}
            className={cn(
              "flex justify-between px-2.5 py-1.5",
              i > 0 && "border-t border-line-subtle",
            )}
          >
            <span className="text-ink-secondary">{a}</span>
            <span className={cn("font-medium tabular", c)}>{b}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export function McpDemo() {
  const [active, setActive] = useState<number | null>(0);
  const [phase, setPhase] = useState<"answer" | "thinking">("answer");

  const ask = (i: number) => {
    if (i === active && phase === "answer") return;
    setActive(i);
    setPhase("thinking");
    setTimeout(() => setPhase("answer"), 750);
  };

  const a = active !== null ? ANSWERS[active] : null;

  return (
    <div className="flex min-h-[420px] w-full flex-col p-4 sm:p-5">
      {/* header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-inverse text-ink-inverse">
            <Icon icon={SparklesIcon} size={15} />
          </span>
          <span className="text-[14px] font-semibold">Ask Winday</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-100 px-2 py-0.5 text-[11px] font-medium text-sage-700">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-success" />
          MCP connected
        </span>
      </div>

      {/* conversation */}
      <div className="flex-1 space-y-3">
        {a && (
          <>
            <div className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-inverse px-3 py-2 text-[13px] text-ink-inverse">
                {a.q}
              </div>
            </div>
            <div className="flex gap-2">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-subtle text-brand">
                <Icon icon={SparklesIcon} size={13} />
              </span>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-line-subtle bg-surface px-3 py-2.5 text-[13px] leading-6 text-ink-secondary">
                <AnimatePresence mode="wait">
                  {phase === "thinking" ? (
                    <motion.div
                      key="thinking"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-[12px] text-ink-muted"
                    >
                      <span className="flex gap-1">
                        {[0, 1, 2].map((d) => (
                          <span
                            key={d}
                            className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ink-muted"
                            style={{ animationDelay: `${d * 0.15}s` }}
                          />
                        ))}
                      </span>
                      {a.thinking}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="answer"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {a.render}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </>
        )}
      </div>

      {/* prompt chips */}
      <div className="mt-4">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {ANSWERS.map((ans, i) => (
            <button
              key={i}
              onClick={() => ask(i)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[12px] transition-colors",
                active === i
                  ? "border-ink/15 bg-surface-inset text-ink"
                  : "border-line-subtle bg-surface text-ink-secondary hover:bg-surface-hover",
              )}
            >
              {ans.q}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-line-subtle bg-surface px-3 py-2">
          <span className="flex-1 text-[13px] text-ink-muted">
            Ask about spend, pacing, leads…
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-inverse text-ink-inverse">
            <Icon icon={ArrowUp01Icon} size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
