import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { PainterlyBackground, type PainterlyVariant } from './PainterlyBackground'

type FeatureSectionProps = {
  id?: string
  eyebrow?: string
  soon?: boolean
  title: ReactNode
  body?: ReactNode
  linkLabel?: string
  href?: string
  media: ReactNode
  /** which side the media sits on (split layout only) */
  reverse?: boolean
  /** paint the media stage with a placeholder painting */
  painterly?: PainterlyVariant
  layout?: 'split' | 'stacked'
  className?: string
}

/** Wraps a demo in an optional painterly stage. */
function MediaStage({
  children,
  painterly,
  className,
}: {
  children: ReactNode
  painterly?: PainterlyVariant
  className?: string
}) {
  if (painterly) {
    return (
      <div className={cn('relative overflow-hidden rounded-[16px] p-5 sm:p-8', className)}>
        <PainterlyBackground variant={painterly} />
        <div className="relative">{children}</div>
      </div>
    )
  }
  return <div className={cn('relative', className)}>{children}</div>
}

export function FeatureSection({
  id,
  eyebrow,
  soon,
  title,
  body,
  linkLabel,
  href,
  media,
  reverse,
  painterly,
  layout = 'split',
  className,
}: FeatureSectionProps) {
  if (layout === 'stacked') {
    return (
      <section id={id} className={cn('shell scroll-mt-24 py-16 sm:py-24', className)}>
        <Reveal className="mx-auto max-w-prose">
          <SectionHeading
            eyebrow={eyebrow}
            soon={soon}
            title={title}
            body={body}
            linkLabel={linkLabel}
            href={href}
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <MediaStage painterly={painterly}>{media}</MediaStage>
        </Reveal>
      </section>
    )
  }

  return (
    <section id={id} className={cn('shell scroll-mt-24 py-16 sm:py-24', className)}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={cn('min-w-0 lg:max-w-[30rem]', reverse && 'lg:order-2 lg:justify-self-end')}>
          <SectionHeading
            eyebrow={eyebrow}
            soon={soon}
            title={title}
            body={body}
            linkLabel={linkLabel}
            href={href}
          />
        </Reveal>
        <Reveal delay={0.1} className={cn('min-w-0', reverse && 'lg:order-1')}>
          <MediaStage painterly={painterly}>{media}</MediaStage>
        </Reveal>
      </div>
    </section>
  )
}
