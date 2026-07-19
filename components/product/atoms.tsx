"use client";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
} from "@hugeicons/core-free-icons";

/* ------------------------------------------------------------------ */
/* Delta — sign + text, colored by favorability (DS: color never alone) */
/* ------------------------------------------------------------------ */
export function Delta({
  value,
  favorable,
  className,
}: {
  value: string;
  favorable: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-[11px] leading-4 tabular",
        favorable ? "text-success" : "text-danger",
        className,
      )}
    >
      <Icon
        icon={value.trim().startsWith("-") ? ArrowDown01Icon : ArrowUp01Icon}
        size={12}
      />
      {value}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* KPI card — padding 16, label (muted) + Metric value + delta caption   */
/* ------------------------------------------------------------------ */
export function KpiCard({
  label,
  value,
  delta,
  favorable = true,
  active = false,
  unavailable = false,
  className,
}: {
  label: string;
  value?: string;
  delta?: string;
  favorable?: boolean;
  active?: boolean;
  unavailable?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded-md border bg-surface p-3 transition-colors",
        active ? "border-brand ring-1 ring-brand/25" : "border-line-subtle",
        className,
      )}
    >
      <span className="text-[11px] font-medium uppercase tracking-wide text-ink-muted">
        {label}
      </span>
      {unavailable ? (
        <>
          <span className="text-[22px] font-medium leading-7 text-ink-muted">
            —
          </span>
          <span className="text-[11px] leading-4 text-ink-muted">
            Data unavailable
          </span>
        </>
      ) : (
        <>
          <span className="text-[22px] font-medium leading-7 tabular text-ink">
            {value}
          </span>
          {delta ? (
            <span className="flex items-center gap-1 text-[11px] leading-4 text-ink-muted">
              <Delta value={delta} favorable={favorable} />
              <span>vs prev.</span>
            </span>
          ) : (
            <span className="text-[11px] leading-4 text-ink-muted">
              vs prev. period
            </span>
          )}
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pacing bar — over / nominal / under coloring (DS pacing tokens)       */
/* ------------------------------------------------------------------ */
export type PacingStatus = "nominal" | "over" | "under";

const pacingColor: Record<PacingStatus, string> = {
  nominal: "bg-pacing-nominal",
  over: "bg-pacing-over",
  under: "bg-pacing-under",
};
const pacingText: Record<PacingStatus, string> = {
  nominal: "text-brand-text",
  over: "text-ochre-700",
  under: "text-clay-700",
};

export function PacingRow({
  label,
  logo,
  spent,
  budget,
  projection,
  status,
}: {
  label: string;
  logo?: React.ReactNode;
  spent: string;
  budget: string;
  projection: number;
  status: PacingStatus;
}) {
  const pct = Math.min(100, (projection / 120) * 100);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2 text-[13px]">
        <span className="flex shrink-0 items-center gap-2 whitespace-nowrap font-medium text-ink">
          {logo}
          {label}
        </span>
        <span className="flex items-center gap-2 whitespace-nowrap tabular text-ink-muted">
          <span>
            {spent} / {budget}
          </span>
          <span className={cn("font-medium", pacingText[status])}>
            proj. {projection}%
          </span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-pacing-track">
        <div
          className={cn("h-full rounded-full transition-all duration-700 ease-out-expo", pacingColor[status])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Segmented control — filters a view (DS §10)                           */
/* ------------------------------------------------------------------ */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-line-subtle bg-surface-raised p-0.5",
        className,
      )}
    >
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            "rounded-[5px] px-2.5 py-1 text-[12px] font-medium transition-colors",
            value === opt
              ? "bg-inverse text-ink-inverse"
              : "text-ink-secondary hover:text-ink",
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tabs — 2px near-black underline on active (DS §10)                    */
/* ------------------------------------------------------------------ */
export function Tabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-line-subtle">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={cn(
            "-mb-px border-b-2 pb-2 pt-1 text-[13px] font-medium transition-colors",
            value === opt.id
              ? "border-ink text-ink"
              : "border-transparent text-ink-muted hover:text-ink-secondary",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
