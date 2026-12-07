# Opal UI

Dashboard and CRM components for React, built on Next.js, Tailwind and shadcn/ui.
Glass panes, colored KPI tiles, switchable palettes, light and dark, and full
Arabic (RTL) and English (LTR) support out of the box.

> Status: early. This repo holds the reference app the components are being
> extracted from. See [ROADMAP.md](ROADMAP.md).

## Run it

```bash
npm install
npm run dev -- -p 3002
```

Open http://localhost:3002. Use the dock to switch palette, light/dark and language.
A link can also set them: `/lang/en?next=/&palette=pastel&theme=dark`.

## Make your own palette

Every color comes from CSS variables in `src/app/globals.css`. Each palette is one
block like `[data-palette="ocean"] { ... }` plus a dark version. Copy a block,
rename it, change the colors, and add the name to `palettes` in `src/lib/prefs.ts`.

## Structure

| Path | What it is |
|---|---|
| `src/app/globals.css` | Tokens, palettes, glass and tile utilities |
| `src/components/admin` | Shell, dock, nav pills, segmented control, primitives, motion |
| `src/components/overview` | KPI tiles, mini charts, gauge, bar chart |
| `src/components/ui` | shadcn/ui base components, restyled |
| `src/lib/i18n` | Arabic and English dictionaries, server and client helpers |
| `src/lib/mock-data.ts` | Demo data (a home services marketplace) |

## License

MIT (to be added before the first public release). See [CREDITS.md](CREDITS.md).
