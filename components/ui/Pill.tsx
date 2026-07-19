import { cn } from "@/lib/utils";

type Tone =
  | "neutral"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "cold"
  | "warm"
  | "hot"
  | "soon";

// Subtle fill + on-subtle text. No border, no shadow. Tone carries the meaning.
const tones: Record<Tone, string> = {
  neutral: "bg-surface-inset text-ink-secondary",
  brand: "bg-brand-subtle text-brand-text",
  success: "bg-sage-100 text-sage-700",
  warning: "bg-ochre-100 text-ochre-700",
  danger: "bg-clay-100 text-clay-700",
  cold: "bg-slate-100 text-slate-700",
  warm: "bg-ochre-100 text-ochre-700",
  hot: "bg-plum-100 text-plum-700",
  soon: "bg-surface-inset text-ink-muted",
};

const dotColor: Record<Tone, string> = {
  neutral: "bg-ink-muted",
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  cold: "bg-slate-400",
  warm: "bg-warning",
  hot: "bg-plum-600",
  soon: "bg-ink-muted",
};

export function Pill({
  tone = "neutral",
  dot = false,
  children,
  className,
}: {
  tone?: Tone;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[12px] font-medium leading-4",
        tones[tone],
        className,
      )}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", dotColor[tone])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

/** A muted "Soon" tag for unavailable features (DS overlay pattern). */
export function SoonTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line-subtle bg-surface-raised px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-muted",
        className,
      )}
    >
      Soon
    </span>
  );
}
