import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number with thin-space thousands separators (FR/editorial style). */
export function fmt(n: number): string {
  return n.toLocaleString("en-US").replace(/,/g, " ");
}

/** Format a euro amount, e.g. 9840 -> "9 840 €" */
export function eur(n: number, opts: { decimals?: number } = {}): string {
  const v = n.toLocaleString("en-US", {
    minimumFractionDigits: opts.decimals ?? 0,
    maximumFractionDigits: opts.decimals ?? 0,
  });
  return `${v.replace(/,/g, " ")} €`;
}
