export type ClassValue = string | number | false | null | undefined

/** Tiny className joiner (no external deps). */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
