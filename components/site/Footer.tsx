import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const COLUMNS: { title: string; links: { label: string; href: string; soon?: boolean }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Multi-tenant", href: "#product" },
      { label: "Workspaces", href: "#product" },
      { label: "MCP Connector", href: "#mcp" },
      { label: "Budget Planner", href: "#budget" },
      { label: "Signals", href: "#", soon: true },
      { label: "Automations", href: "#", soon: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "MCP setup", href: "#mcp" },
      { label: "Changelog", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
      { label: "DPA", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line-subtle bg-surface-raised/40">
      <div className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-[240px] text-[14px] leading-6 text-ink-secondary">
              The paid media cockpit for independent operators, growth managers and
              media buyers.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] font-medium text-ink">{col.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-1.5 text-[14px] text-ink-secondary transition-colors hover:text-ink"
                    >
                      {l.label}
                      {l.soon && (
                        <span className="text-[10px] uppercase tracking-wide text-ink-muted">
                          soon
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line-subtle pt-6 sm:flex-row">
          <p className="text-[13px] text-ink-muted">
            © {new Date().getFullYear()} Winday Data. All rights reserved.
          </p>
          <p className="text-[13px] text-ink-muted">
            Made for the operators who run other people&apos;s ad budgets.
          </p>
        </div>
      </div>
    </footer>
  );
}
