import { useId } from 'react'
import { motion } from 'framer-motion'
import { buildSmoothPath } from '@/lib/chart'

type AreaChartProps = {
  values: number[]
  color: string
  width?: number
  height?: number
  className?: string
}

/**
 * Smooth area chart that morphs when `values`/`color` change.
 * Styled to match the real Winday Data PerformanceChart: dashed grid on the
 * sand-200 border colour, a soft top-down gradient fill and a 2px stroke.
 */
export function AreaChart({ values, color, width = 640, height = 180, className }: AreaChartProps) {
  const id = useId().replace(/:/g, '')
  const { line, area } = buildSmoothPath(values, width, height, 10)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label="Daily performance trend"
    >
      <defs>
        <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* dashed gridlines (chart-grid = sand200 #E8E6E0) */}
      {[0.2, 0.4, 0.6, 0.8].map((g) => (
        <line
          key={g}
          x1="0"
          x2={width}
          y1={height * g}
          y2={height * g}
          stroke="#E8E6E0"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      ))}
      <motion.path
        d={area}
        fill={`url(#fill-${id})`}
        animate={{ d: area }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ d: line, stroke: color }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  )
}
