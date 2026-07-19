import { Wordmark } from './ui/Wordmark'
import { ThemeToggle } from './ui/ThemeToggle'

const COLUMNS: { title: string; links: string[] }[] = [
  { title: 'Product', links: ['Platforms', 'Workspaces', 'MCP connector', 'Budget planner', 'Roadmap'] },
  { title: 'Company', links: ['About', 'Careers', 'Changelog', 'Contact'] },
  { title: 'Resources', links: ['Docs', 'MCP guide', 'Blog', 'Status'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'DPA'] },
]

export function Footer() {
  return (
    <footer className="border-t border-ink/[0.08] bg-paper">
      <div className="shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-[16rem]">
            <Wordmark />
            <p className="mt-4 text-[14px] leading-relaxed text-ink/55">
              The command center for independent paid media. Every platform, every client, one calm
              place.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink/40">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[14px] text-ink/65 transition-colors duration-200 hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink/[0.08] pt-6 text-[13px] text-ink/45 sm:flex-row sm:items-center">
          <span>© {2026} Winday. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              All systems operational
            </span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  )
}
