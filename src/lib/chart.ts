/** Chart path helpers — Catmull-Rom → cubic Bézier for smooth, consistent paths. */

export type PathPair = { line: string; area: string }

/**
 * Build a smooth line + closed area path from a series of values (0..1).
 * Point count is fixed by the caller so the resulting `d` strings share the
 * same command structure — which lets framer-motion morph between them.
 */
export function buildSmoothPath(values: number[], width: number, height: number, pad = 6): PathPair {
  const n = values.length
  const innerW = width
  const innerH = height - pad * 2
  const pts = values.map((v, i) => ({
    x: (i / (n - 1)) * innerW,
    y: pad + (1 - clamp01(v)) * innerH,
  }))

  let line = `M ${round(pts[0].x)} ${round(pts[0].y)}`
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    line += ` C ${round(c1x)} ${round(c1y)}, ${round(c2x)} ${round(c2y)}, ${round(p2.x)} ${round(p2.y)}`
  }

  const area = `${line} L ${round(width)} ${round(height)} L 0 ${round(height)} Z`
  return { line, area }
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}
function round(v: number) {
  return Math.round(v * 100) / 100
}

/** Deterministic pseudo-random series so demos look organic but stable. */
export function seededSeries(seed: number, n = 24, base = 0.5, volatility = 0.34): number[] {
  let s = seed * 9301 + 49297
  const rand = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  const out: number[] = []
  let v = base
  for (let i = 0; i < n; i++) {
    v += (rand() - 0.5) * volatility
    v = Math.max(0.12, Math.min(0.95, v))
    // gentle upward drift for a flattering trend
    out.push(Math.min(0.96, v + (i / n) * 0.12))
  }
  return out
}
