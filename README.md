# Winday Data — Marketing site

The homepage for **Winday Data**, the command center for independent paid‑media,
growth and media‑buying pros. Premium, editorial marketing site built to match
the Winday design system, with interactive product demos (not static
screenshots).

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** (design tokens in `tailwind.config.js`)
- **Framer Motion** — scroll reveals + micro‑interactions (respects
  `prefers-reduced-motion`)
- **Lucide** — SVG icons
- Self‑hosted fonts: **Charter** (display serif, with Source Serif 4 fallback)
  + **Instrument Sans** (UI) + **JetBrains Mono**

## Design system

Pulled from the Winday Data Figma:

| Token        | Value       | Usage                     |
| ------------ | ----------- | ------------------------- |
| `paper`      | `#f7f7f4`   | page background           |
| `surface`    | `#f2f1ed`   | cards / containers        |
| `ink`        | `#26251e`   | primary text (warm black) |
| `chalk`      | `#e6e5e0`   | secondary buttons         |
| display font | Charter     | editorial headlines       |
| UI font      | Instrument Sans | body / interface      |

## Structure

- `Hero` — centered headline + CTAs + interactive dashboard on a painterly stage
- `LogoMarquee` — “plugs into your stack” platform strip
- Feature sections (varied layouts): `Platforms`, `Workspaces`, `Mcp`,
  `Budget` (mirrors the real Budget Planner page), `Roadmap` (Signals +
  Automations, “soon”)
- `Manifesto`, `FinalCta`, `Footer`

Each product container is a **live demo** with basic interactions, wrapped in
`ProductFrame` and (where used) placed on a `PainterlyBackground`.

### Painterly backgrounds

The painterly stages are **placeholders** (CSS/SVG washes). To drop in the real
paintings, add the image to `public/backgrounds/` and pass
`image="/backgrounds/your-file.jpg"` to `<PainterlyBackground>` — nothing else
changes. See `src/components/ui/PainterlyBackground.tsx`.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run lint     # tsc --noEmit
```
