import { useEffect, useState } from 'react'
import { Sun, Monitor, Moon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { type Theme, applyTheme, getStoredTheme, setTheme } from '@/lib/theme'

const OPTIONS: { value: Theme; icon: typeof Sun; label: string }[] = [
  { value: 'light', icon: Sun, label: 'Light' },
  { value: 'system', icon: Monitor, label: 'System' },
  { value: 'dark', icon: Moon, label: 'Dark' },
]

export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>('system')

  useEffect(() => {
    const stored = getStoredTheme()
    setThemeState(stored)
    applyTheme(stored)
    // keep the "system" choice in sync with the OS preference
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (getStoredTheme() === 'system') applyTheme('system')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const choose = (t: Theme) => {
    setThemeState(t)
    setTheme(t)
  }

  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex items-center gap-0.5 rounded-full border border-ink/10 bg-surface p-0.5"
    >
      {OPTIONS.map((o) => {
        const active = theme === o.value
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => choose(o.value)}
            aria-pressed={active}
            aria-label={o.label}
            title={o.label}
            className={cn(
              'grid h-7 w-7 place-items-center rounded-full transition-colors',
              active ? 'bg-ink text-paper' : 'text-ink/45 hover:text-ink',
            )}
          >
            <o.icon className="h-[15px] w-[15px]" strokeWidth={1.9} />
          </button>
        )
      })}
    </div>
  )
}
