import { cn } from "@/lib/utils";

/**
 * A macOS-style window that wraps a product demo. It floats above a
 * background-image scene, so — unlike a plain DS card — it earns a soft
 * elevation shadow (the "floating above the plane" rule).
 */
export function BrowserFrame({
  title,
  children,
  className,
  bodyClassName,
  chrome = "app",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  chrome?: "app" | "browser";
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line-subtle bg-surface shadow-modal ring-1 ring-black/[0.03]",
        className,
      )}
    >
      <div className="relative flex h-9 items-center gap-2 border-b border-line-subtle bg-surface-raised px-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e0c7bd]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e6d7b0]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#c3d3c1]" />
        </div>
        {title && (
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[12px] font-medium text-ink-muted">
            {title}
          </div>
        )}
      </div>
      <div className={cn("relative", bodyClassName)}>{children}</div>
    </div>
  );
}
