import { Megaphone, BarChart3, Contact } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { cn } from '@/lib/cn'
import {
  LinkedInLogo,
  GoogleLogo,
  RedditLogo,
  MetaLogo,
  TikTokLogo,
  MicrosoftLogo,
} from '../ui/logos'

type LogoCmp = (p: { size?: number; className?: string }) => JSX.Element
type Item = { name: string; Logo?: LogoCmp; soon?: boolean }

const CATEGORIES: {
  icon: typeof Megaphone
  title: string
  desc: string
  items: Item[]
}[] = [
  {
    icon: Megaphone,
    title: 'Ad accounts',
    desc: 'Pull spend, delivery and performance from every ad platform you run.',
    items: [
      { name: 'LinkedIn Ads', Logo: LinkedInLogo },
      { name: 'Google Ads', Logo: GoogleLogo },
      { name: 'Reddit Ads', Logo: RedditLogo },
      { name: 'Meta Ads', Logo: MetaLogo, soon: true },
      { name: 'TikTok Ads', Logo: TikTokLogo, soon: true },
      { name: 'Microsoft Ads', Logo: MicrosoftLogo, soon: true },
    ],
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    desc: 'Tie ad spend to what happens after the click.',
    items: [
      { name: 'Google Analytics', soon: true },
      { name: 'Search Console', soon: true },
      { name: 'Plausible', soon: true },
    ],
  },
  {
    icon: Contact,
    title: 'CRM',
    desc: 'Sync leads and pipeline so revenue closes the loop.',
    items: [
      { name: 'Attio' },
      { name: 'HubSpot', soon: true },
      { name: 'Salesforce', soon: true },
      { name: 'Pipedrive', soon: true },
    ],
  },
]

function PlatformChip({ name, Logo, soon }: Item) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-[12px] border px-3 py-1.5 text-[14px] font-medium',
        soon ? 'border-ink/[0.08] text-ink/45' : 'border-ink/[0.12] bg-paper text-ink/80',
      )}
    >
      {Logo && <Logo size={16} className={soon ? 'opacity-55' : undefined} />}
      {name}
      {soon && (
        <span className="rounded-full bg-accent-warm/[0.12] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-accent-warm">
          Soon
        </span>
      )}
    </span>
  )
}

export function Platforms() {
  return (
    <section id="platforms" className="bg-paper py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Multi-platform"
          title="Every platform, one roof."
          body="Ad accounts, analytics and your CRM — connect each once and Winday keeps every number flowing into a single, always-fresh view."
        />

        <div className="mx-auto mt-14 max-w-4xl divide-y divide-ink/10 border-y border-ink/10 sm:mt-16">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="grid gap-5 py-8 md:grid-cols-[minmax(0,270px)_1fr] md:gap-10 md:py-9"
            >
              <div className="flex items-start gap-3">
                <cat.icon className="mt-0.5 h-6 w-6 shrink-0 text-ink" strokeWidth={1.6} />
                <div>
                  <h3 className="font-display text-[21px] leading-tight text-ink">{cat.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink/55">{cat.desc}</p>
                </div>
              </div>
              <div className="flex flex-wrap content-start gap-2.5">
                {cat.items.map((it) => (
                  <PlatformChip key={it.name} {...it} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
