import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section id="pricing" className="mx-auto max-w-content scroll-mt-24 px-5 py-20 lg:px-8">
      <Reveal y={24}>
        <div className="relative overflow-hidden rounded-2xl bg-inverse px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* painterly glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 120% at 50% 0%, rgba(123,167,217,0.18), transparent 60%), radial-gradient(50% 80% at 80% 100%, rgba(200,180,154,0.12), transparent 60%)",
            }}
          />
          <div className="bg-noise pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative">
            <h2 className="font-display mx-auto max-w-2xl text-balance text-[32px] leading-[1.08] tracking-tight text-ink-inverse sm:text-[48px]">
              Make Paid Media Management your{" "}
              <em className="italic">unfair advantage.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-[16px] leading-7 text-sand-400">
              Connect your first platform in minutes. See every client&apos;s pacing
              before your next stand-up.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button variant="inverse" size="lg" href="#" arrow>
                Get started free
              </Button>
              <a
                href="#"
                className="rounded-[10px] px-5 py-2.5 text-[15px] font-medium text-sand-300 transition-colors hover:text-ink-inverse"
              >
                Talk to us →
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
