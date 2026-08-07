"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { smoothPath } from "./AreaChart";

/**
 * PerformanceChart — the "Daily performance" chart of the Winday Data app,
 * rebuilt in plain SVG (the app draws it with Recharts).
 *
 * Faithful details: dashed grid on both axes, a hidden Y axis per metric so
 * mixed units share one plot, gradient area fill 0.35 → 0.02, 2px monotone
 * line, "02 Jul"-style X ticks and a left tick scale driven by the FIRST
 * selected metric.
 */

export type MetricKind = "money" | "number" | "pct" | "ratio";

export interface ChartSeries {
  key: string;
  label: string;
  color: string;
  kind: MetricKind;
  values: number[];
}

/** Thousands separator used across the app (narrow no-break space). */
const THIN_SPACE = " ";

export function formatSpaced(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits })
    .formatToParts(value)
    .map((p) => (p.type === "group" ? THIN_SPACE : p.value))
    .join("");
}

/** Axis tick text — mirrors the app's `fmtAxis`. */
function fmtAxis(v: number, kind: MetricKind): string {
  if (kind === "money") return `${formatSpaced(v)}${THIN_SPACE}€`;
  if (kind === "pct") return `${v.toFixed(1)}%`;
  if (kind === "ratio") return `${v.toFixed(1)}×`;
  return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(Math.round(v));
}

/** Round `v` up to 1/2/2.5/5 × 10ⁿ — the "nice number" a tick scale lands on. */
function niceCeil(v: number): number {
  if (v <= 0) return 1;
  const base = 10 ** Math.floor(Math.log10(v));
  const n = v / base;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * base;
}

const VB_W = 1000;
const TOP = 10; // Recharts' top margin
const AXIS_H = 22; // room for the X tick labels

export function PerformanceChart({
  days,
  series,
  height = 240,
}: {
  /** One label per point, already formatted ("02 Jul"). */
  days: string[];
  series: ChartSeries[];
  height?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const plotH = height - TOP - AXIS_H;
  const n = days.length;

  // The visible scale belongs to the first metric; every other series is
  // normalised against its own max, exactly like the app's per-metric YAxis.
  const [scaleSeries] = series;
  const step = niceCeil(Math.max(...scaleSeries.values) / 4);
  const ticks = [0, 1, 2, 3, 4].map((i) => i * step);
  const domainMax = ticks[4];

  const xAt = (i: number) => (i / (n - 1)) * VB_W;
  const yAt = (v: number, max: number) => plotH - (max > 0 ? v / max : 0) * plotH;

  // Six evenly spread X labels, left- and right-aligned at the edges (Recharts
  // thins its category ticks the same way).
  const labelIdx = [0, 1, 2, 3, 4, 5].map((i) => Math.round((i / 5) * (n - 1)));

  return (
    <div className="w-full">
      <div className="relative w-full" style={{ height }}>
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute left-0 w-9 -translate-y-1/2 text-right text-[11px] leading-none text-ink-secondary tabular"
            style={{ top: TOP + yAt(t, domainMax) }}
          >
            {fmtAxis(t, scaleSeries.kind)}
          </span>
        ))}

        {/* left 40 / right 16 — the app's Recharts margins */}
        <div className="absolute right-4 left-10" style={{ top: TOP, height: plotH }}>
          <svg
            viewBox={`0 0 ${VB_W} ${plotH}`}
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="Daily performance"
          >
            <defs>
              {series.map((s) => (
                <linearGradient
                  key={s.key}
                  id={`grad-${uid}-${s.key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={s.color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>

            {/* Dashed grid — horizontals on the tick scale, verticals per day */}
            {ticks.map((t) => (
              <line
                key={`h-${t}`}
                x1="0"
                x2={VB_W}
                y1={yAt(t, domainMax)}
                y2={yAt(t, domainMax)}
                stroke="var(--border-subtle)"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {days.map((_, i) => (
              <line
                key={`v-${i}`}
                x1={xAt(i)}
                x2={xAt(i)}
                y1="0"
                y2={plotH}
                stroke="var(--border-subtle)"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {series.map((s) => {
              const max = Math.max(...s.values, 0) || 1;
              const pts = s.values.map((v, i) => ({
                x: xAt(i),
                y: yAt(v, s.key === scaleSeries.key ? domainMax : max),
              }));
              const line = smoothPath(pts);
              return (
                <g key={s.key}>
                  <motion.path
                    d={`${line} L ${VB_W} ${plotH} L 0 ${plotH} Z`}
                    fill={`url(#grad-${uid}-${s.key})`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* No `vectorEffect` here on purpose: with a non-uniform
                      viewBox scale it makes the browser measure the dash
                      pattern in screen units while `pathLength` is in user
                      units, and the drawn line stops short of the last point.
                      The horizontal scale is ~1, so the stroke reads at 2px. */}
                  <motion.path
                    d={line}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                </g>
              );
            })}

            {/* X axis line (the app's YAxis draws none) */}
            <line
              x1="0"
              x2={VB_W}
              y1={plotH}
              y2={plotH}
              stroke="var(--text-secondary)"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex justify-between pl-10 pr-4 text-[11px] leading-none text-ink-secondary">
          {labelIdx.map((i) => (
            <span key={i}>{days[i]}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
