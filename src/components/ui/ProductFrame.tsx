import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ProductFrameProps = {
  children: ReactNode
  /** optional address-bar label, e.g. "app.winday.co/dashboard" */
  url?: string
  className?: string
  /** tone of the window body */
  tone?: 'surface' | 'paper' | 'ink'
}

/**
 * The floating "browser window" that holds every interactive product demo.
 * Chrome + soft shadow come straight from the Figma design system.
 */
export function ProductFrame({ children, url, className, tone = 'paper' }: ProductFrameProps) {
  const body =
    tone === 'ink' ? 'bg-ink text-paper' : tone === 'surface' ? 'bg-surface' : 'bg-paper'

  return (
    <div
      className={cn(
        // force-light keeps every product preview a light "screenshot" island,
        // regardless of the page theme
        'force-light relative flex min-w-0 flex-col overflow-hidden rounded-card shadow-float',
        'ring-1 ring-ink/10',
        body,
        className,
      )}
    >
      {/* title bar */}
      <div className="flex h-8 shrink-0 items-center gap-3 border-b px-3">
        <div className="chrome-dots flex items-center gap-1.5">
          <span />
          <span />
          <span />
        </div>
        {url && (
          <div className="mx-auto flex max-w-[62%] items-center gap-1.5 truncate rounded-md bg-ink/[0.04] px-2.5 py-0.5">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-40">
              <path
                d="M7 11V7a5 5 0 0 1 10 0v4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect x="4" y="11" width="16" height="9" rx="2" fill="currentColor" opacity="0.5" />
            </svg>
            <span className="truncate font-mono text-[11px] text-ink/45">{url}</span>
          </div>
        )}
      </div>
      {/* window body */}
      <div className="relative min-h-0 min-w-0 flex-1">{children}</div>
    </div>
  )
}
