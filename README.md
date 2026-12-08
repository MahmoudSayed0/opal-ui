<div align="center">

<img src="brand/opal-logo.svg" width="96" height="96" alt="Opal UI logo" />

# Opal UI

**Dashboard components that feel alive.**<br/>
Glass panes, coloured KPI tiles and pill navigation for CRM and admin apps.<br/>
Copy any piece into your React project with one command and make it yours.

[![MIT license](https://img.shields.io/badge/license-MIT-a99ff8?style=flat-square)](LICENSE)
[![shadcn registry](https://img.shields.io/badge/shadcn-registry-7fe0d6?style=flat-square)](#install)
[![React 19](https://img.shields.io/badge/React-19-ffb3cc?style=flat-square)](https://react.dev)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-8fd9ff?style=flat-square)](https://tailwindcss.com)

<img src="brand/screenshots/landing.jpg" alt="Opal UI landing page with live KPI tiles, pill navigation and status labels" width="100%" />

</div>

## Why Opal

- **Copy, not install.** Each component lands in your project as a file you own. No package to fight.
- **Six palettes, light and dark.** Swap the whole look with one attribute. Every colour is a token.
- **Right to left ready.** Built and tested in Arabic and English, so layouts flip correctly.
- **Motion that settles.** Counters, sliding pills and drawn charts, all respecting reduced motion.

## Install

Opal is a [shadcn](https://ui.shadcn.com) registry, so it works in any React project with Tailwind CSS 4.

**1. Set up shadcn** (skip if you already use it)

```bash
npx shadcn@latest init
```

**2. Add the Opal theme** and import it after Tailwind

```bash
npx shadcn@latest add https://raw.githubusercontent.com/MahmoudSayed0/opal-ui/main/public/r/opal-theme.json
```

```css
/* app/globals.css */
@import "tailwindcss";
@import "../styles/opal.css";
```

```tsx
// app/layout.tsx: choose a palette and a theme
<html lang="en" data-palette="opal" data-theme="light">
```

**3. Add components**

```bash
npx shadcn@latest add https://raw.githubusercontent.com/MahmoudSayed0/opal-ui/main/public/r/kpi-tile.json
```

## Components

| Component | What it does |
| --- | --- |
| `kpi-tile` | Coloured card for one number: counts up, shows the change and a mini chart (bars, sparkline, ring, equaliser) |
| `status-pill` | Tinted status labels with a dot or an icon, for badges and table cells |
| `nav-pills` | Pill navigation whose highlight stretches toward the new item, then settles |
| `segmented-control` | Equal width tabs with a sliding highlight, counts and arrow keys |
| `theme-toggle` | Light and dark switch where the new theme spreads out of the button as a soft wave |
| `empty-state` | Icon, one line, a hint and an optional action for empty lists |
| `confirm-dialog` | One dialog for every confirmation, with an optional required reason |
| `count-up` | A number that counts up to its value |
| `panel` | Glass card with a title, description and action |
| `avatar` | Photo or initials tinted from the name, plus an overlapping stack |
| `rating` | Five stars filled to the value, with a review count |
| `live-pill` | Mint pill with a pulsing dot for live numbers |
| `data-table` | Table with sortable columns, row hover and an empty message |
| `activity-feed` | Vertical timeline of recent calls, emails and changes |
| `area-chart` | Soft area chart for one or two series, with a hover tooltip |
| `bar-list` | Ranked horizontal bars that grow in one after another |
| `gauge` | Half circle 0 to 100 score that sweeps into place |
| `search-input` | Round search field with a clear button |
| `pipeline-board` | Deals pipeline: drag cards between stages, totals update |
| `opal-theme` | Tokens, palettes and the glass, tile and well styles |

Replace `kpi-tile` in the install command with any name above. Every component has a live preview and its full source on the components site (run it locally, then open `/components`).

<img src="brand/screenshots/components.jpg" alt="Component page with a live preview, install command and source code" width="100%" />

## Theme tokens

Every colour is a CSS variable on `<html>`. Two attributes pick the set: `data-palette` (`opal`, `mono`, `pastel`, `ocean`, `sage`, `teal`) and `data-theme` (`light`, `dark`). To make your own palette, copy one `[data-palette]` block in `opal.css` and change the values.

| Token | Used for |
| --- | --- |
| `--op-bg` | Page background |
| `--op-text` | Main text |
| `--op-primary` | Brand colour: highlights, active states |
| `--op-primary-soft` | Tinted backgrounds for brand badges |
| `--op-pill` / `--op-on-pill` | The dark navigation pill and its text |
| `--op-dock` | Side dock and dark panels |
| `--op-sky` `--op-mint` `--op-lemon` `--op-coral` | KPI tile colours |
| `--op-c1` … `--op-c5` | Chart series |
| `--op-up` / `--op-down` / `--op-warn` | Success, danger and warning |

## Templates

Whole dashboards built from the components, each with its own layout. Open one live at `/templates`, then copy its folder into your app.

| Template | Layout | Folder |
| --- | --- | --- |
| **Sales CRM** | Top bar, KPI strip, revenue vs target, pipeline health, draggable pipeline, deals, lead sources, activity | `src/app/templates/sales` |
| **Operations admin** | Side dock, coloured KPI tiles, requests chart, orders, join requests, providers, audit log, Arabic and English | `src/app/(dashboard)` |

<img src="public/templates/sales.jpg" alt="Sales CRM template" width="100%" />

<img src="public/templates/operations.jpg" alt="Operations admin template" width="100%" />

## Run locally

```bash
git clone https://github.com/MahmoudSayed0/opal-ui.git
cd opal-ui
npm install
npm run dev
```

Open <http://localhost:3000> for the landing page, `/components` for the docs and `/templates` for the full dashboards.

## Roadmap

CRM blocks are next: deals pipeline, contacts, activity timeline, notes and tasks, inbox, calendar and more. See [ROADMAP.md](ROADMAP.md).

## License

[MIT](LICENSE). Free for personal and commercial projects. Built on the open source projects listed in [CREDITS.md](CREDITS.md).
