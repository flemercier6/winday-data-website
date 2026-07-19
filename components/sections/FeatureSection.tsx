import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { SoonTag } from "@/components/ui/Pill";
import { ProductScene, type SceneVariant } from "@/components/ui/ProductScene";
import { Button } from "@/components/ui/Button";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

export function FeatureSection({
  id,
  eyebrow,
  eyebrowIcon,
  soon = false,
  title,
  description,
  bullets = [],
  cta,
  scene = "sky",
  reverse = false,
  demo,
}: {
  id?: string;
  eyebrow: string;
  eyebrowIcon: any;
  soon?: boolean;
  title: React.ReactNode;
  description: string;
  bullets?: string[];
  cta?: { label: string; href: string };
  scene?: SceneVariant;
  reverse?: boolean;
  demo: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-content scroll-mt-24 px-5 py-16 lg:px-8 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <div className={cn(reverse && "lg:order-2")}>
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line-subtle bg-surface-raised text-ink-secondary">
                <Icon icon={eyebrowIcon} size={16} />
              </span>
              <span className="text-[13px] font-medium uppercase tracking-wider text-ink-secondary">
                {eyebrow}
              </span>
              {soon && <SoonTag />}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="font-display text-balance text-[30px] leading-[1.1] tracking-tight text-ink sm:text-[38px]">
              {title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 max-w-prose text-pretty text-[16px] leading-7 text-ink-secondary">
              {description}
            </p>
          </Reveal>

          {bullets.length > 0 && (
            <ul className="mt-6 flex flex-col gap-2.5">
              {bullets.map((b, i) => (
                <Reveal as="li" key={b} delay={0.12 + i * 0.05} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                    <Icon icon={Tick02Icon} size={13} />
                  </span>
                  <span className="text-[15px] leading-6 text-ink">{b}</span>
                </Reveal>
              ))}
            </ul>
          )}

          {cta && (
            <Reveal delay={0.2}>
              <div className="mt-7">
                <Button variant="secondary" href={cta.href} arrow>
                  {cta.label}
                </Button>
              </div>
            </Reveal>
          )}
        </div>

        {/* Product container on scene */}
        <div className={cn(reverse && "lg:order-1")}>
          <Reveal delay={0.1} y={24}>
            <ProductScene variant={scene}>
              <div className="overflow-hidden rounded-xl border border-line-subtle bg-surface shadow-modal ring-1 ring-black/[0.03]">
                {demo}
              </div>
            </ProductScene>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
