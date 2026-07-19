import { type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { SoonBadge } from './Badge'

type SectionHeadingProps = {
  eyebrow?: string
  soon?: boolean
  title: ReactNode
  body?: ReactNode
  linkLabel?: string
  href?: string
  align?: 'left' | 'center'
  className?: string
  /** headline size preset */
  size?: 'md' | 'lg'
}

export function SectionHeading({
  eyebrow,
  soon,
  title,
  body,
  linkLabel,
  href = '#',
  align = 'left',
  className,
  size = 'md',
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div
      className={cn(
        'flex flex-col',
        centered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <div className={cn('mb-4 flex items-center gap-2.5', centered && 'justify-center')}>
          <span className="eyebrow">{eyebrow}</span>
          {soon && <SoonBadge />}
        </div>
      )}
      <h2
        className={cn(
          'display text-ink',
          size === 'lg'
            ? 'text-[clamp(2.4rem,5vw,3.75rem)]'
            : 'text-[clamp(2rem,3.6vw,2.9rem)]',
          centered ? 'max-w-[16ch]' : 'max-w-[18ch]',
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            'mt-4 text-[17px] leading-relaxed text-ink/65',
            centered ? 'max-w-[52ch]' : 'max-w-[46ch]',
          )}
        >
          {body}
        </p>
      )}
      {linkLabel && (
        <a href={href} className="link-arrow group mt-6">
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  )
}
