import { cn } from "@/lib/utils";

/**
 * ProductScene — a rounded "container with a background image" that a product
 * demo (BrowserFrame) floats inside. Painterly gradient placeholders ship now
 * and are swapped for a real image later by passing `image`.
 */

export type SceneVariant = "sky" | "dawn" | "dusk" | "meadow" | "sand" | "slate";

// Muted, impressionist gradient backdrops built from the brand palette.
const backdrops: Record<SceneVariant, string> = {
  sky: `radial-gradient(120% 90% at 50% -10%, #cfe0ef 0%, #b8cde0 34%, #b3b6cf 60%, #a9b79b 100%)`,
  dawn: `radial-gradient(120% 90% at 50% -10%, #f3e6cf 0%, #ecd6bf 32%, #e0c3b1 62%, #c8b49a 100%)`,
  dusk: `radial-gradient(120% 95% at 50% -10%, #c4cfe0 0%, #b0a9c6 40%, #8f88ab 72%, #6e6d8c 100%)`,
  meadow: `radial-gradient(120% 90% at 50% -10%, #cfe0e2 0%, #b6cdc0 36%, #a9c19c 64%, #8fae86 100%)`,
  sand: `radial-gradient(120% 90% at 50% -10%, #f5f1e6 0%, #ece5d6 40%, #ddd3c1 72%, #cabfaa 100%)`,
  slate: `radial-gradient(120% 90% at 50% -10%, #d7dee6 0%, #c1ccd7 40%, #a9b7c4 72%, #93a2b0 100%)`,
};

export function ProductScene({
  variant = "sky",
  image,
  children,
  className,
  padded = true,
}: {
  variant?: SceneVariant;
  image?: string;
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line-subtle",
        padded ? "p-5 sm:p-8 lg:p-12" : "",
        className,
      )}
      style={
        image
          ? undefined
          : { backgroundImage: backdrops[variant] }
      }
    >
      {/* Real background image layer (added later) */}
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Painterly softening: light bloom top, gentle vignette, fine grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 55% at 50% 0%, rgba(255,255,255,0.35), transparent 60%), radial-gradient(120% 100% at 50% 120%, rgba(31,30,29,0.12), transparent 55%)",
        }}
      />
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative">{children}</div>
    </div>
  );
}
