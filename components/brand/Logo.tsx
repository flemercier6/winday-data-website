import { cn } from "@/lib/utils";

/**
 * Winday Data mark — a "W" set in a near-black rounded square (bg/inverse),
 * exactly as documented in the design system header.
 */
export function LogoMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const radius = Math.round(size * 0.28);
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-inverse text-ink-inverse",
        className,
      )}
      style={{ width: size, height: size, borderRadius: radius }}
      aria-hidden="true"
    >
      <span
        className="font-display leading-none"
        style={{ fontSize: Math.round(size * 0.56), fontWeight: 700 }}
      >
        W
      </span>
    </span>
  );
}

export function Logo({
  showSub = false,
  className,
  markSize = 28,
}: {
  showSub?: boolean;
  className?: string;
  markSize?: number;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={markSize} />
      <span className="flex flex-col leading-tight">
        <span className="text-[15px] font-semibold tracking-tight text-ink">
          Winday Data
        </span>
        {showSub && (
          <span className="text-[11px] leading-none text-ink-muted">
            Paid media cockpit
          </span>
        )}
      </span>
    </span>
  );
}
