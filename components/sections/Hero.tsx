import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Pill } from "@/components/ui/Pill";
import { ProductScene } from "@/components/ui/ProductScene";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { DashboardDemo } from "@/components/product/DashboardDemo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(54,112,178,0.06), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-content px-5 pt-16 text-center lg:px-8 lg:pt-24">
        <Reveal>
          <div className="mb-5 inline-flex">
            <Pill tone="neutral" dot>
              For independent paid media, growth &amp; media buyers
            </Pill>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="font-display mx-auto max-w-4xl text-balance text-[40px] leading-[1.05] tracking-tight text-ink sm:text-[56px] lg:text-[68px]">
            Make Paid Media Management your{" "}
            <em className="italic text-ink">unfair advantage.</em>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-prose text-pretty text-[17px] leading-7 text-ink-secondary sm:text-[18px]">
            The cockpit for solo operators running paid media across clients.
            Connect every platform, pilot every workspace from one place, and
            never overspend a budget again.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="lg" href="#" arrow>
              Get started
            </Button>
            <Button variant="secondary" size="lg" href="#product" arrow>
              Discover the products
            </Button>
          </div>
          <p className="mt-4 text-[13px] text-ink-muted">
            Free to start · No credit card · Live in minutes
          </p>
        </Reveal>
      </div>

      {/* Product container on painterly background. Tighter padding than the
          feature scenes: the dashboard replica needs the width to breathe. */}
      <Reveal delay={0.2} y={28}>
        <div className="mx-auto mt-14 max-w-content px-5 lg:px-8">
          <ProductScene variant="sky" padded={false} className="p-4 sm:p-6">
            <BrowserFrame>
              <DashboardDemo />
            </BrowserFrame>
          </ProductScene>
        </div>
      </Reveal>
    </section>
  );
}
