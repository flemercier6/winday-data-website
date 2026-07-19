import { cn } from '@/lib/cn'

/**
 * Painterly background for product containers.
 *
 * ┌─────────────────────────────────────────────────────────────────┐
 * │ PLACEHOLDER — swap for the real paintings later.                  │
 * │ Pass `image="/backgrounds/xyz.jpg"` (drop files in public/) and   │
 * │ the CSS wash below is automatically replaced. Nothing else to     │
 * │ change anywhere in the codebase.                                  │
 * └─────────────────────────────────────────────────────────────────┘
 */

export type PainterlyVariant = 'lavender' | 'meadow' | 'sunset'

const WASHES: Record<PainterlyVariant, string> = {
  // impressionist lavender field (matches the Figma hero)
  lavender: [
    'radial-gradient(60% 55% at 18% 22%, rgba(206,214,232,0.95) 0%, rgba(206,214,232,0) 60%)',
    'radial-gradient(50% 60% at 82% 18%, rgba(216,201,168,0.85) 0%, rgba(216,201,168,0) 62%)',
    'radial-gradient(65% 50% at 30% 78%, rgba(139,127,174,0.9) 0%, rgba(139,127,174,0) 60%)',
    'radial-gradient(60% 55% at 78% 72%, rgba(124,139,90,0.85) 0%, rgba(124,139,90,0) 60%)',
    'radial-gradient(120% 90% at 50% 50%, rgba(159,174,122,0.5) 0%, rgba(120,120,100,0.15) 100%)',
    'linear-gradient(180deg, #cdd6e6 0%, #b7ae94 100%)',
  ].join(','),
  // golden meadow
  meadow: [
    'radial-gradient(55% 55% at 20% 20%, rgba(224,209,150,0.95) 0%, rgba(224,209,150,0) 60%)',
    'radial-gradient(55% 55% at 82% 26%, rgba(207,216,232,0.8) 0%, rgba(207,216,232,0) 60%)',
    'radial-gradient(60% 55% at 32% 82%, rgba(111,138,79,0.9) 0%, rgba(111,138,79,0) 62%)',
    'radial-gradient(60% 55% at 80% 74%, rgba(201,163,78,0.85) 0%, rgba(201,163,78,0) 60%)',
    'linear-gradient(180deg, #dfcf9a 0%, #8a9a5f 100%)',
  ].join(','),
  // warm sunset
  sunset: [
    'radial-gradient(55% 55% at 22% 22%, rgba(232,197,168,0.95) 0%, rgba(232,197,168,0) 60%)',
    'radial-gradient(55% 55% at 80% 20%, rgba(214,143,122,0.85) 0%, rgba(214,143,122,0) 60%)',
    'radial-gradient(60% 55% at 30% 80%, rgba(154,134,176,0.85) 0%, rgba(154,134,176,0) 62%)',
    'radial-gradient(60% 55% at 78% 76%, rgba(201,143,74,0.8) 0%, rgba(201,143,74,0) 60%)',
    'linear-gradient(180deg, #e8c5a8 0%, #b98a6a 100%)',
  ].join(','),
}

type Props = {
  variant?: PainterlyVariant
  /** When provided, uses the real painting instead of the CSS placeholder. */
  image?: string
  className?: string
}

export function PainterlyBackground({ variant = 'lavender', image, className }: Props) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {image ? (
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <div className="absolute inset-0" style={{ backgroundImage: WASHES[variant] }} />
          {/* painterly texture: soft turbulence, evokes brush strokes */}
          <svg className="absolute inset-0 h-full w-full opacity-[0.22] mix-blend-soft-light">
            <filter id={`grain-${variant}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#grain-${variant})`} />
          </svg>
          <svg className="absolute inset-0 h-full w-full opacity-[0.35] mix-blend-overlay">
            <filter id={`strokes-${variant}`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="2" seed="7" />
              <feColorMatrix type="saturate" values="0.2" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.7" />
              </feComponentTransfer>
            </filter>
            <rect width="100%" height="100%" filter={`url(#strokes-${variant})`} />
          </svg>
        </>
      )}
      {/* gentle vignette to seat the floating card */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,transparent_55%,rgba(38,37,30,0.16)_100%)]" />
    </div>
  )
}
