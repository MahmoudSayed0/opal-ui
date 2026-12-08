/** The components listed in the docs, in sidebar order. Each `slug` is a registry item name. */
export interface DocEntry {
  slug: string;
  title: string;
  description: string;
  group: "Foundation" | "Data display" | "Navigation" | "Feedback";
}

export const docs: DocEntry[] = [
  { slug: "kpi-tile", title: "KPI tile", group: "Data display", description: "A coloured card for one number: it counts up, shows the change and a small chart." },
  { slug: "status-pill", title: "Status pill", group: "Data display", description: "Tinted labels with a dot or an icon, for badges and table cells." },
  { slug: "empty-state", title: "Empty state", group: "Data display", description: "What a list shows when there is nothing in it." },
  { slug: "count-up", title: "Count up", group: "Data display", description: "A number that counts up to its value." },
  { slug: "nav-pills", title: "Nav pills", group: "Navigation", description: "Pill navigation whose highlight stretches toward the new item, then settles." },
  { slug: "segmented-control", title: "Segmented control", group: "Navigation", description: "Equal width tabs with a sliding highlight and counts." },
  { slug: "theme-toggle", title: "Theme toggle", group: "Foundation", description: "Light and dark switch: the new theme spreads out of the button as a soft wave." },
  { slug: "confirm-dialog", title: "Confirm dialog", group: "Feedback", description: "One dialog for every confirmation, with an optional required reason." },
];

/** Where the built registry files are served. Raw GitHub works as soon as the repo is pushed. */
export const REGISTRY_URL =
  process.env.NEXT_PUBLIC_REGISTRY_URL ?? "https://raw.githubusercontent.com/MahmoudSayed0/opal-ui/main/public/r";
export const REPO_URL = "https://github.com/MahmoudSayed0/opal-ui";
