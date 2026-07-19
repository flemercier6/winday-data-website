/**
 * Real platform brand marks, inlined as SVG so they stay crisp and dependency-free.
 * Nominative use — these denote the ad platforms Winday connects to.
 */
import { cn } from '@/lib/cn'

type LogoProps = { size?: number; className?: string; title?: string }

function svgProps(size: number, className?: string, title?: string) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    className: cn('shrink-0', className),
    role: 'img',
    'aria-label': title,
    xmlns: 'http://www.w3.org/2000/svg',
  } as const
}

export function LinkedInLogo({ size = 20, className, title = 'LinkedIn' }: LogoProps) {
  return (
    <svg {...svgProps(size, className, title)}>
      <rect width="24" height="24" rx="4.2" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M8.34 18.5H5.7V9.9h2.64v8.6ZM7.02 8.73a1.53 1.53 0 1 1 0-3.07 1.53 1.53 0 0 1 0 3.07Zm11.48 9.77h-2.63v-4.18c0-1-.02-2.28-1.39-2.28-1.4 0-1.61 1.09-1.61 2.21v4.25h-2.63V9.9h2.52v1.18h.04c.35-.67 1.21-1.38 2.5-1.38 2.67 0 3.17 1.76 3.17 4.05v4.75Z"
      />
    </svg>
  )
}

export function GoogleLogo({ size = 20, className, title = 'Google' }: LogoProps) {
  return (
    <svg {...svgProps(size, className, title)}>
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.55-5.17 3.55-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z" />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  )
}

export function RedditLogo({ size = 20, className, title = 'Reddit' }: LogoProps) {
  return (
    <svg {...svgProps(size, className, title)}>
      <circle cx="12" cy="12" r="12" fill="#FF4500" />
      <path
        fill="#fff"
        d="M20 12.05a1.79 1.79 0 0 0-3.03-1.28 8.83 8.83 0 0 0-4.7-1.49l.8-3.76 2.62.56a1.27 1.27 0 1 0 .14-.86l-2.93-.62a.42.42 0 0 0-.5.33l-.9 4.19a8.83 8.83 0 0 0-4.76 1.49A1.79 1.79 0 1 0 4 13.36a3.5 3.5 0 0 0-.04.54c0 2.76 3.22 5 7.19 5s7.19-2.24 7.19-5a3.5 3.5 0 0 0-.04-.54A1.78 1.78 0 0 0 20 12.05ZM8.4 13.33a1.27 1.27 0 1 1 2.54 0 1.27 1.27 0 0 1-2.54 0Zm7.02 3.35c-.86.86-2.5.92-2.97.92s-2.11-.06-2.97-.92a.32.32 0 0 1 .46-.46c.54.55 1.69.74 2.51.74s1.98-.19 2.52-.74a.32.32 0 1 1 .46.46Zm-.23-2.08a1.27 1.27 0 1 1 0-2.54 1.27 1.27 0 0 1 0 2.54Z"
      />
    </svg>
  )
}

export function MetaLogo({ size = 20, className, title = 'Meta' }: LogoProps) {
  return (
    <svg {...svgProps(size, className, title)}>
      <path
        d="M3.4 12c0-2.53 1.24-4.6 3.05-4.6 1.03 0 1.85.62 2.86 2.06.3.42.6.9.92 1.42-.4.62-.77 1.18-1.11 1.66-.94 1.32-1.48 1.7-2.18 1.7-.86 0-1.36-.76-1.36-2.08"
        fill="none"
        stroke="#0866FF"
        strokeWidth="2.1"
      />
      <path
        d="M8.23 9.46C9.62 7.5 10.86 6.4 12.6 6.4c2.36 0 4.3 2.62 5.86 5.6.9 1.72 1.42 2.75 2.13 2.75.68 0 1.01-.62 1.01-1.75"
        fill="none"
        stroke="#0866FF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M20.6 13c0 2.5-1.02 4.1-3.02 4.1-1.35 0-2.28-.78-3.45-2.86l-1.9-3.42C10.9 8.24 9.94 6.4 8.05 6.4 4.83 6.4 3.4 9.5 3.4 12"
        fill="none"
        stroke="#0866FF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function TikTokLogo({ size = 20, className, title = 'TikTok' }: LogoProps) {
  const note =
    'M16.6 5.82c-.9-.6-1.5-1.55-1.66-2.65a3.9 3.9 0 0 1-.04-.55h-2.98v11.9c0 1.3-1.06 2.36-2.36 2.36a2.36 2.36 0 0 1-.6-4.65v-3.06a5.42 5.42 0 1 0 6.54 5.3V9.2a7.03 7.03 0 0 0 4.1 1.31V7.53a4.13 4.13 0 0 1-3-1.71Z'
  return (
    <svg {...svgProps(size, className, title)}>
      <path d={note} transform="translate(-0.9,0.9)" fill="#25F4EE" />
      <path d={note} transform="translate(0.9,-0.9)" fill="#FE2C55" />
      <path d={note} fill="#111111" />
    </svg>
  )
}

export function MicrosoftLogo({ size = 20, className, title = 'Microsoft' }: LogoProps) {
  return (
    <svg {...svgProps(size, className, title)}>
      <path fill="#F25022" d="M2.5 2.5h8.6v8.6H2.5z" />
      <path fill="#7FBA00" d="M12.9 2.5h8.6v8.6h-8.6z" />
      <path fill="#00A4EF" d="M2.5 12.9h8.6v8.6H2.5z" />
      <path fill="#FFB900" d="M12.9 12.9h8.6v8.6h-8.6z" />
    </svg>
  )
}

/** Small monochrome mark for the MCP connector (not a third-party brand). */
export function McpMark({ size = 20, className, title = 'MCP' }: LogoProps) {
  return (
    <svg {...svgProps(size, className, title)}>
      <path
        d="M12 2.6 20.2 7v10L12 21.4 3.8 17V7L12 2.6Z"
        fill="none"
        stroke="#7a5cc0"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" fill="#7a5cc0" />
    </svg>
  )
}
