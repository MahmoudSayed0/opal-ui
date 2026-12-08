/** Full page templates built from Opal components. */
export const templates = [
  {
    slug: "sales",
    title: "Sales CRM",
    href: "/templates/sales",
    image: "/templates/sales.jpg",
    description: "Top bar layout for a sales team: KPI strip, revenue against target, pipeline health, a draggable deals pipeline, deals table and activity.",
    tags: ["Top bar", "Pipeline", "Charts"],
    source: "src/app/templates/sales",
  },
  {
    slug: "operations",
    title: "Operations admin",
    href: "/dashboard",
    image: "/templates/operations.jpg",
    description: "Side dock layout for running a service: coloured KPI tiles, requests chart, orders, join requests, providers and an audit log. Arabic and English.",
    tags: ["Side dock", "RTL", "Tables"],
    source: "src/app/(dashboard)",
  },
] as const;
