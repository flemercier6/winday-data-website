import { cn } from '@/lib/cn'

/** Small "Soon" pill with a gently pulsing status dot. */
export function SoonBadge({ className, label = 'Soon' }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border bg-paper/70 px-2.5 py-1',
        'font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60 backdrop-blur',
        className,
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-accent-warm opacity-75 animate-pulseDot" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-warm" />
      </span>
      {label}
    </span>
  )
}

/** Neutral text chip used for eyebrows inside product frames. */
export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border bg-surface px-2.5 py-1 font-sans text-[12px] font-medium text-ink/70',
        className,
      )}
    >
      {children}
    </span>
  )
}
