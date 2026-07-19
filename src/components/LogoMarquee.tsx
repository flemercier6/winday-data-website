import { Reveal } from './ui/Reveal'
import {
  LinkedInLogo,
  GoogleLogo,
  RedditLogo,
  MetaLogo,
  TikTokLogo,
  MicrosoftLogo,
  McpMark,
} from './ui/logos'

const PLATFORMS = [
  { name: 'LinkedIn Ads', Logo: LinkedInLogo },
  { name: 'Google Ads', Logo: GoogleLogo },
  { name: 'Reddit Ads', Logo: RedditLogo },
  { name: 'Meta', Logo: MetaLogo },
  { name: 'TikTok Ads', Logo: TikTokLogo },
  { name: 'Microsoft Ads', Logo: MicrosoftLogo },
  { name: 'MCP', Logo: McpMark },
]

function Row() {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {PLATFORMS.map((p) => (
        <li key={p.name} className="flex items-center gap-2.5 whitespace-nowrap">
          <p.Logo size={22} className="opacity-90" />
          <span className="font-sans text-[16px] font-medium text-ink/55">{p.name}</span>
        </li>
      ))}
    </ul>
  )
}

export function LogoMarquee() {
  return (
    <section className="border-y border-ink/[0.07] bg-paper py-10">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">Built to plug into your entire stack</p>
        </Reveal>
      </div>
      <Reveal delay={0.08} className="relative mt-7 overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
        <div className="flex w-max animate-marquee">
          <Row />
          <Row />
          <Row />
        </div>
      </Reveal>
    </section>
  )
}
