import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Wordmark } from './ui/Wordmark'

const LINKS = [
  { label: 'Platforms', href: '#platforms' },
  { label: 'Workspaces', href: '#workspaces' },
  { label: 'MCP', href: '#mcp' },
  { label: 'Budget', href: '#budget' },
  { label: 'Roadmap', href: '#roadmap' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'transition-all duration-300',
          scrolled
            ? 'border-b border-ink/[0.08] bg-paper/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav className="shell flex h-16 items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Winday Data — home">
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink/70 transition-colors duration-200 hover:bg-black/[0.04] hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <a href="#" className="btn-ghost text-[15px] text-ink/80">
              Sign in
            </a>
            <a href="#get-started" className="btn-primary">
              Get started
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-black/[0.05] md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* mobile menu */}
        {open && (
          <div className="border-t border-ink/[0.08] bg-paper/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-[17px] font-medium text-ink/80 hover:bg-black/[0.04]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-2">
              <a href="#" className="btn-secondary w-full">
                Sign in
              </a>
              <a href="#get-started" className="btn-primary w-full">
                Get started
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
