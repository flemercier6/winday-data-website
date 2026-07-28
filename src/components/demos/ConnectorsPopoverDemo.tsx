import { useState, type ReactNode } from 'react'
import {
  Check,
  ChevronsUpDown,
  Clock,
  Loader2,
  LogOut,
  Plug,
  Plus,
  Settings,
  Users,
} from 'lucide-react'
import { LinkedInLogo, RedditLogo, GoogleLogo } from '@/components/ui/logos'

/**
 * The connectors popover, reproduced from the real data.winday.app app.
 *
 * Every element here is lifted from the product source:
 *  - the popover shell + the menu rail → `WorkspaceSwitcher` (components/workspace-switcher.tsx)
 *  - the connector cards → the Connectors screen (routes/_authenticated/connectors.index.tsx)
 *
 * Only the composition is new: the app opens the Connectors entry as a full
 * page, here it is shown as the popover's active tab so the whole catalogue
 * fits in one preview. Copy is translated to English to match the site.
 */

/* Real data.winday.app palette (light) — mirrors the app's CSS variables */
const C = {
  bg: '#FAF9F5', // --background · sand50
  card: '#FFFFFF', // --card / --popover
  text: '#1F1E1D', // --foreground · sand950
  muted: '#6E6D66', // --muted-foreground · sand600
  faint: '#9B9A93', // sand500
  border: '#E8E6E0', // --border · sand200
  subtle: '#F0EEE9', // --secondary / --muted / --accent · sand150
  emeraldBg: 'rgba(16,185,129,0.15)', // emerald-500/15
  emeraldFg: '#047857', // emerald-700
} as const

const FONT = '"Instrument Sans Variable", ui-sans-serif, system-ui, sans-serif'
/* shadcn `shadow-md`, as used by the app's PopoverContent */
const SHADOW_MD = '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'

type Status = 'available' | 'coming-soon'

type Connector = {
  id: string
  name: string
  category: string
  description: string
  status: Status
  /** letter-tile fallback, exactly like the app for platforms with no asset */
  logo?: string
  logoBg?: string
  Logo?: (p: { size?: number; className?: string }) => JSX.Element
  /** the app's image logos sit on a white tile — keep transparent marks framed */
  framed?: boolean
}

/* Same list, same order, same categories as connectors.index.tsx */
const CONNECTORS: Connector[] = [
  {
    id: 'linkedin-ads',
    name: 'LinkedIn Ads',
    category: 'Advertising',
    description: 'Import your LinkedIn Ads campaigns, ad accounts and performance.',
    status: 'available',
    Logo: LinkedInLogo,
  },
  {
    id: 'reddit-ads',
    name: 'Reddit Ads',
    category: 'Advertising',
    description: 'Import your Reddit Ads campaigns, ad groups and performance.',
    status: 'available',
    Logo: RedditLogo,
  },
  {
    id: 'meta-ads',
    name: 'Meta Ads',
    category: 'Advertising',
    description: 'Facebook & Instagram Ads — coming soon.',
    status: 'coming-soon',
    logo: 'M',
    logoBg: '#1877F2',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    category: 'Advertising',
    description: 'Import your Google Ads accounts (Search, Display, YouTube).',
    status: 'available',
    Logo: GoogleLogo,
    framed: true,
  },
  {
    id: 'tiktok-ads',
    name: 'TikTok Ads',
    category: 'Advertising',
    description: 'TikTok Ads Manager campaigns — coming soon.',
    status: 'coming-soon',
    logo: 'T',
    logoBg: '#1F1E1D',
  },
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    category: 'Analytics',
    description: 'Connect your GA4 properties — coming soon.',
    status: 'coming-soon',
    logo: 'GA',
    logoBg: '#F9AB00',
  },
  {
    id: 'attio',
    name: 'Attio',
    category: 'CRM',
    description: 'Match your engaged companies with your Attio deals.',
    status: 'available',
    logo: 'A',
    logoBg: '#1F1E1D',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'CRM',
    description: 'Sync contacts, deals and marketing — coming soon.',
    status: 'coming-soon',
    logo: 'H',
    logoBg: '#FF7A59',
  },
]

const WORKSPACES = [
  { id: 'aurora', name: 'Aurora Labs' },
  { id: 'northwind', name: 'Northwind' },
  { id: 'lumen', name: 'Lumen AI' },
]

/* ── app primitives ──────────────────────────────────────────── */

/** `Badge` — rounded-md border px-2.5 py-0.5 font-semibold */
function Badge({
  children,
  tone,
  size = 12,
}: {
  children: ReactNode
  tone: 'emerald' | 'secondary'
  size?: number
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-transparent px-2.5 py-0.5 font-semibold"
      style={{
        fontSize: size,
        background: tone === 'emerald' ? C.emeraldBg : C.subtle,
        color: tone === 'emerald' ? C.emeraldFg : C.text,
      }}
    >
      {children}
    </span>
  )
}

/** `Button` size="sm" — h-8 rounded-md px-3 text-xs font-medium */
function AppButton({
  children,
  variant = 'default',
  disabled,
  onClick,
}: {
  children: ReactNode
  variant?: 'default' | 'outline'
  disabled?: boolean
  onClick?: () => void
}) {
  const base =
    variant === 'default'
      ? { background: C.text, color: '#fff', boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)' }
      : { background: C.bg, color: C.text, border: `1px solid ${C.border}` }
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-8 w-full items-center justify-center gap-2 rounded-md px-3 text-[12px] font-medium transition-opacity"
      style={{ ...base, opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      {children}
    </button>
  )
}

/** Rows in the popover menu — px-2 py-1.5 text-sm rounded-md hover:bg-accent */
function MenuRow({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof Plug
  label: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[14px] transition-colors"
      style={{
        background: active ? C.subtle : 'transparent',
        color: C.text,
        fontWeight: active ? 600 : 400,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      <span className="truncate">{label}</span>
    </button>
  )
}

function Separator() {
  return <div className="my-1 h-px" style={{ background: C.border }} />
}

/* ── connector card — connectors.index.tsx, one for one ──────── */

function ConnectorCard({
  connector,
  connected,
  connecting,
  onToggle,
}: {
  connector: Connector
  connected: boolean
  connecting: boolean
  onToggle: () => void
}) {
  const { Logo, logo, logoBg, framed } = connector
  const soon = connector.status === 'coming-soon'

  return (
    <div
      className="flex flex-col rounded-xl p-5 transition-shadow"
      style={{
        background: C.card,
        border: `1px solid ${connected ? C.text : C.border}`,
        boxShadow: connected ? '0 1px 2px 0 rgb(0 0 0 / 0.05)' : 'none',
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          {Logo ? (
            framed ? (
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
                style={{ background: '#fff', border: `1px solid ${C.border}` }}
              >
                <Logo size={24} />
              </span>
            ) : (
              <Logo size={40} className="rounded-lg" />
            )
          ) : (
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-[14px] font-bold text-white"
              style={{ background: logoBg }}
            >
              {logo}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="text-[14px] font-semibold leading-tight" style={{ color: C.text }}>
              {connector.name}
            </h3>
            <p
              className="mt-0.5 text-[11px] uppercase leading-tight tracking-wide"
              style={{ color: C.muted }}
            >
              {connector.category}
            </p>
          </div>
        </div>
        {soon ? (
          <Badge tone="secondary" size={10}>
            <Clock className="h-3 w-3" /> Soon
          </Badge>
        ) : (
          <Badge tone="emerald">
            <Check className="h-3 w-3" /> Available
          </Badge>
        )}
      </div>

      <p className="mt-3 flex-1 text-[14px] leading-5" style={{ color: C.muted }}>
        {connector.description}
      </p>

      <div className="mt-4">
        {soon ? (
          <AppButton variant="outline" disabled>
            Coming soon
          </AppButton>
        ) : connecting ? (
          <AppButton variant="outline" disabled>
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Connecting…
          </AppButton>
        ) : connected ? (
          <AppButton variant="outline" onClick={onToggle}>
            <Check className="h-3.5 w-3.5" /> Connected
          </AppButton>
        ) : (
          <AppButton onClick={onToggle}>Connect</AppButton>
        )}
      </div>
    </div>
  )
}

/* ── the demo ────────────────────────────────────────────────── */

export function ConnectorsPopoverDemo() {
  const [workspace, setWorkspace] = useState('aurora')
  const [connected, setConnected] = useState<Record<string, boolean>>({
    'linkedin-ads': true,
    'reddit-ads': true,
    'google-ads': true,
  })
  const [connecting, setConnecting] = useState<string | null>(null)

  const current = WORKSPACES.find((w) => w.id === workspace)!

  const toggle = (id: string) => {
    if (connecting) return
    if (connected[id]) {
      setConnected((c) => ({ ...c, [id]: false }))
      return
    }
    setConnecting(id)
    window.setTimeout(() => {
      setConnected((c) => ({ ...c, [id]: true }))
      setConnecting(null)
    }, 900)
  }

  return (
    <div
      className="relative h-full w-full"
      style={{ background: C.bg, color: C.text, fontFamily: FONT }}
    >
      {/* sidebar header — the popover's trigger, straight from AppSidebar */}
      <div
        className="absolute flex items-center gap-2"
        style={{ left: 24, top: 12, width: 212, height: 32 }}
      >
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 rounded-md px-1 text-left"
        >
          <span className="flex min-w-0 items-center gap-2">
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-[12px] font-bold"
              style={{ background: C.text, color: C.bg }}
            >
              {current.name[0]}
            </span>
            <span className="truncate text-[14px] font-semibold">{current.name}</span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0" style={{ color: C.faint }} />
        </button>
      </div>

      {/* PopoverContent — rounded-md border bg-popover shadow-md, align="start" */}
      <div
        className="absolute overflow-hidden rounded-md"
        style={{
          left: 24,
          top: 48,
          width: 1192,
          background: C.card,
          border: `1px solid ${C.border}`,
          boxShadow: SHADOW_MD,
        }}
      >
        <div className="flex">
          {/* ── menu rail: the popover's own content ── */}
          <div
            className="flex w-[212px] shrink-0 flex-col px-1 py-1"
            style={{ borderRight: `1px solid ${C.border}` }}
          >
            {WORKSPACES.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setWorkspace(w.id)}
                className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-[14px] transition-colors"
                style={{ background: workspace === w.id ? C.subtle : 'transparent' }}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-[11px] font-bold"
                  style={{ background: C.text, color: C.bg }}
                >
                  {w.name[0]}
                </span>
                <span className="flex-1 truncate font-medium">{w.name}</span>
                {workspace === w.id && (
                  <span
                    className="grid h-5 w-5 shrink-0 place-items-center rounded-full"
                    style={{ background: C.text, color: '#fff' }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </button>
            ))}

            <div className="pt-1">
              <MenuRow icon={Plus} label="Create workspace" />
            </div>

            <Separator />
            <MenuRow icon={Users} label="Ad accounts" />
            <MenuRow icon={Plug} label="Connectors" active />
            <MenuRow icon={Settings} label="Workspace settings" />

            <Separator />
            <MenuRow icon={LogOut} label="Sign out" />
          </div>

          {/* ── Connectors tab ── */}
          <div className="min-w-0 flex-1 p-5">
            <div>
              <h2 className="text-[16px] font-semibold tracking-tight">Connectors</h2>
              <p className="mt-0.5 text-[13px]" style={{ color: C.muted }}>
                Connect your marketing platforms to centralise your data.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {CONNECTORS.map((c) => (
                <ConnectorCard
                  key={c.id}
                  connector={c}
                  connected={Boolean(connected[c.id])}
                  connecting={connecting === c.id}
                  onToggle={() => toggle(c.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
