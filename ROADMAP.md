# Opal UI roadmap

Goal: a clean, open source component kit for CRM and admin apps. People add single
components to their project (shadcn registry style) or start from a full template.
Every component works in Arabic and English, light and dark, and every palette.

## Stage 1: Foundation
- [ ] Monorepo: `packages/ui` (components), `apps/docs` (site), `apps/demo` (template)
- [ ] Tokens: the palette system as a documented theme API
- [ ] Palette builder page: pick 4 to 6 colors, preview, export CSS
- [ ] i18n and direction helpers usable outside the demo
- [ ] Our own visual identity: opal shimmer accents, signature mesh, logo

## Stage 2: Component catalog

### Layout and navigation
App shell · dock · nav pills · page header · breadcrumbs · command palette (Ctrl K) ·
mobile bottom bar · settings layout · split view (list and detail)

### Data display
KPI tile (+ mini bars, sparkline, ring, equaliser) · gauge card · stat strip ·
data table (sort, filter, select, bulk actions, column picker, saved views) ·
record card · status dot and pill · avatar and avatar stack · rating · tags ·
progress and coverage bars · empty states · skeleton loaders

### Charts
Bar with lens tooltip · area · line · donut · funnel · heatmap (activity calendar) ·
leaderboard · cohort table · map by region

### CRM blocks
Contacts list and profile · companies · deals pipeline (Kanban with drag) ·
lead scoring · activity timeline · notes and comments with mentions ·
tasks and reminders · email and WhatsApp log · call log · quotes and invoices ·
approval queue · tickets and support inbox · calendar and scheduling ·
file attachments · audit log · import (CSV mapping) and export

### Forms and input
Inputs · selects and combobox · date and range picker · phone input with country ·
money input · tag input · rich text · file drop zone · multi step form · filter builder

### Feedback and overlays
Toasts · confirm dialog · floating drawer · popover menus · notifications center ·
onboarding checklist · inline validation

## Stage 3: Data adapters
Components take plain data. Adapters connect them to a backend:
Supabase (first) · REST · Firebase. Includes auth, roles, and an audit trail.

## Stage 4: Distribution
- [ ] Registry: `npx shadcn add opal/<component>`
- [ ] Starter: `npx create-opal-app`
- [ ] Docs site with live previews and a copy button
- [ ] MIT license, contributing guide, GitHub release
