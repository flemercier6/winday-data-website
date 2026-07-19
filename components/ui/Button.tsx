import Link from "next/link";
import { forwardRef } from "react";
import { Icon } from "./Icon";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] font-medium transition-all duration-200 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45 select-none";

const variants: Record<Variant, string> = {
  // Primary = near-black (bg/inverse). Brand blue is NOT used for primary (DS §9).
  primary:
    "bg-inverse text-ink-inverse hover:opacity-90 active:opacity-100",
  secondary:
    "bg-surface text-ink border border-line hover:bg-surface-hover",
  ghost: "text-ink hover:bg-surface-hover",
  // Inverse = light button on dark sections
  inverse:
    "bg-ink-inverse text-ink hover:opacity-90",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-[14px]",
  lg: "h-11 px-5 text-[15px]",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  arrow?: boolean;
  external?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      arrow = false,
      external = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = cn(base, variants[variant], sizes[size], className);
    const inner = (
      <>
        {children}
        {arrow && (
          <Icon
            icon={ArrowRight01Icon}
            size={size === "sm" ? 15 : 17}
            className="transition-transform duration-200 ease-out-expo group-hover/btn:translate-x-0.5"
          />
        )}
      </>
    );

    if (href) {
      const isExternal = external || href.startsWith("http");
      if (isExternal) {
        return (
          <a
            href={href}
            className={classes}
            target="_blank"
            rel="noopener noreferrer"
          >
            {inner}
          </a>
        );
      }
      return (
        <Link href={href} className={classes}>
          {inner}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {inner}
      </button>
    );
  },
);
Button.displayName = "Button";
