import { cn } from '@/lib/cn'

/** Winday logo: rounded ink tile with a serif W + wordmark. */
export function Wordmark({
  className,
  invert = false,
  showText = true,
}: {
  className?: string
  invert?: boolean
  showText?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'grid h-7 w-7 place-items-center rounded-[7px] font-display text-[17px] leading-none',
          invert ? 'bg-paper text-ink' : 'bg-ink text-paper',
        )}
        aria-hidden="true"
      >
        W
      </span>
      {showText && (
        <span
          className={cn(
            'font-sans text-[18px] font-semibold tracking-tight',
            invert ? 'text-paper' : 'text-ink',
          )}
        >
          Winday
        </span>
      )}
    </span>
  )
}
