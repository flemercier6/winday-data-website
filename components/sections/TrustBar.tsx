import { Reveal } from "@/components/ui/Reveal";
import {
  LinkedInLogo,
  GoogleLogo,
  RedditLogo,
  MetaLogo,
} from "@/components/brand/PlatformLogos";

const PLATFORMS = [
  { logo: <LinkedInLogo size={20} />, name: "LinkedIn Ads" },
  { logo: <GoogleLogo size={20} />, name: "Google Ads" },
  { logo: <RedditLogo size={20} />, name: "Reddit Ads" },
  { logo: <MetaLogo size={20} />, name: "Meta Ads" },
];

export function TrustBar() {
  return (
    <section className="border-y border-line-subtle bg-surface-raised/50">
      <div className="mx-auto max-w-content px-5 py-10 lg:px-8">
        <Reveal>
          <p className="text-center text-[13px] font-medium uppercase tracking-wider text-ink-muted">
            Works with the platforms you already buy on
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PLATFORMS.map((p) => (
              <span
                key={p.name}
                className="inline-flex items-center gap-2.5 text-[15px] font-medium text-ink-secondary"
              >
                {p.logo}
                {p.name}
              </span>
            ))}
            <span className="inline-flex items-center gap-2 rounded-full border border-line-subtle bg-surface px-3 py-1 text-[13px] font-medium text-ink-muted">
              TikTok Ads
              <span className="text-[11px] uppercase tracking-wide text-ink-muted">
                soon
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
