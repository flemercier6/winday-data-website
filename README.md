# Winday Data — Website

Marketing site for **Winday Data**, the paid-media cockpit for independent
operators, growth managers and media buyers.

Built to match the Winday Data design system (extracted from Figma) and inspired
by the container-on-background product showcase of cursor.com.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — design tokens mirror the Figma system 1:1 (see below)
- **Framer Motion** — micro-interactions in the product demos
- **Hugeicons** (`@hugeicons/react` + core-free-icons) — Stroke Rounded, 1.5px
- **Fonts** (self-hosted via Fontsource): **Charis SIL** (serif display) +
  **Instrument Sans** (UI/body)

## Design system

Tokens live in `tailwind.config.ts` and, for inline/SVG use, in
`app/globals.css` (`:root`). Highlights:

| Token | Value | Use |
|-------|-------|-----|
| `page` / `surface` | `#faf9f5` (sand-50) | warm off-white background |
| `ink` | `#1f1e1d` (sand-950) | primary text & **primary buttons** |
| `brand` | `#3670b2` (blue-600) | links, selections, active states only |
| `radius/md` | 12px | cards |

Principles carried over from the system: **primary buttons are near-black, never
blue**; **cards carry no shadow** (surface + 1px border define them; shadows are
reserved for floating overlays); **numbers use `tabular-nums`**; unavailable
features are marked **"Soon"**, never hidden.

## Homepage sections

Hero (interactive dashboard) → platform bar → six product sections, each a **live,
interactive** container on a painterly scene:

1. **Multi-tenant** — connect LinkedIn / Google / Reddit / Meta
2. **Multi-workspace** — one cockpit per client
3. **MCP Connector** — query your data from any AI
4. **Budget Planner** — live pacing vs. budget
5. **Signals** *(soon)* — anomaly detection
6. **Automations** *(soon)* — when → then rules

→ CTA → footer.

### Background images

The product containers ship with tasteful CSS-gradient placeholders
(`components/ui/ProductScene.tsx`). To use a real image, pass `image="/backgrounds/…"`
to a `<ProductScene>` — drop files in `public/backgrounds/`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```
