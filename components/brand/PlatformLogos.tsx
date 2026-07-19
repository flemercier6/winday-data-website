/* Platform logos keep their own brand colors — outside the token system (DS §6). */

export type PlatformId = "linkedin" | "google" | "reddit" | "meta" | "tiktok";

export function LinkedInLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M8.34 9.6H5.9V18h2.44V9.6ZM7.12 8.5a1.42 1.42 0 1 0 0-2.84 1.42 1.42 0 0 0 0 2.84ZM18.4 18v-4.6c0-2.46-1.32-3.6-3.07-3.6-1.42 0-2.05.78-2.4 1.33V9.6h-2.44V18h2.44v-4.45c0-1.17.22-2.3 1.67-2.3 1.43 0 1.45 1.34 1.45 2.38V18H18.4Z"
      />
    </svg>
  );
}

export function GoogleLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.68-.06-1.34-.17-1.96H12v3.7h5.38a4.6 4.6 0 0 1-1.99 3.02v2.5h3.22c1.88-1.74 2.99-4.3 2.99-7.26Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.9 6.61-2.42l-3.22-2.5c-.9.6-2.05.95-3.39.95-2.6 0-4.8-1.76-5.59-4.12H3.09v2.59A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.91a6 6 0 0 1 0-3.82V7.5H3.09a10 10 0 0 0 0 9l3.32-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.85-2.85C16.95 2.99 14.7 2 12 2A10 10 0 0 0 3.09 7.5l3.32 2.59C7.2 7.73 9.4 5.98 12 5.98Z"
      />
    </svg>
  );
}

export function RedditLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#FF4500" />
      <path
        fill="#fff"
        d="M19.5 12a1.63 1.63 0 0 0-2.76-1.17 8 8 0 0 0-4.2-1.33l.72-3.38 2.35.5a1.17 1.17 0 1 0 .13-.78l-2.63-.56a.4.4 0 0 0-.47.31l-.8 3.77a8.06 8.06 0 0 0-4.28 1.32A1.63 1.63 0 1 0 5.2 13.6a3.2 3.2 0 0 0-.04.5c0 2.56 2.98 4.63 6.65 4.63s6.65-2.07 6.65-4.63a3.2 3.2 0 0 0-.04-.5c.5-.29.83-.83.83-1.44Zm-10.5.94a1.17 1.17 0 1 1 2.34 0 1.17 1.17 0 0 1-2.34 0Zm6.53 3.09c-.8.8-2.33.86-2.78.86-.45 0-1.98-.06-2.78-.86a.3.3 0 0 1 .43-.43c.5.5 1.58.68 2.35.68.77 0 1.85-.18 2.35-.68a.3.3 0 1 1 .43.43Zm-.2-1.92a1.17 1.17 0 1 1 0-2.34 1.17 1.17 0 0 1 0 2.34Z"
      />
    </svg>
  );
}

export function MetaLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#0866FF"
        d="M3 14.1c0 1.2.26 2.12.6 2.68.45.73 1.12 1.04 1.8 1.04.88 0 1.68-.22 3.22-2.32.68-.94 1.5-2.26 2.05-3.09l1.24 1.98c.6.95 1.28 1.98 1.86 2.63.9 1.02 1.62 1.4 2.58 1.4 1.15 0 1.9-.5 2.34-1.25.35-.6.5-1.38.5-2.28 0-1.78-.35-3.76-1.09-5.29C21.1 5.16 20 4.35 18.9 4.35c-.96 0-1.83.55-2.76 1.63-.7.8-1.42 1.88-2.3 3.23l-.34.53-1.06-1.7C10.9 5.79 9.63 4.35 7.9 4.35 6.16 4.35 4.6 5.7 3.57 7.86 2.72 9.63 2.4 11.65 2.4 13.4l.6.7Zm2.13-1.17c0-1.28.22-2.72.72-3.75.4-.83.93-1.35 1.55-1.35.66 0 1.22.42 2 1.55.4.58.85 1.28 1.36 2.1l-.83 1.3c-1.02 1.6-1.5 2.19-2.05 2.63-.4.32-.75.42-1.06.42-.5 0-.9-.24-1.2-.75-.28-.48-.49-1.2-.49-1.9Zm11.9 2.65c-.6 0-1-.36-1.68-1.28-.4-.53-.85-1.24-1.4-2.13l.63-1c.9-1.42 1.57-2.15 2.28-2.15.65 0 1.2.5 1.63 1.35.5.98.73 2.34.73 3.5 0 .6-.11 1.11-.36 1.5-.24.4-.62.71-1.46.71Z"
      />
    </svg>
  );
}

export function PlatformLogo({
  id,
  size = 18,
}: {
  id: PlatformId;
  size?: number;
}) {
  switch (id) {
    case "linkedin":
      return <LinkedInLogo size={size} />;
    case "google":
      return <GoogleLogo size={size} />;
    case "reddit":
      return <RedditLogo size={size} />;
    case "meta":
      return <MetaLogo size={size} />;
    default:
      return <LinkedInLogo size={size} />;
  }
}
