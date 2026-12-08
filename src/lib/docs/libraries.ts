/** Open source libraries the components are built on, shown under "Built with". */
export interface Library {
  name: string;
  role: string;
  url: string;
  /** True when the shadcn CLI installs it with the component. */
  auto: boolean;
}

const known: Record<string, Omit<Library, "auto">> = {
  motion: { name: "Motion", role: "Animations, counting numbers and layout transitions", url: "https://motion.dev" },
  "@phosphor-icons/react": { name: "Phosphor Icons", role: "The icons", url: "https://phosphoricons.com" },
};

/** Libraries for one component: its npm dependencies, then what every Opal component needs. */
export function librariesFor(deps: string[]): Library[] {
  const installed = deps.map((d) => ({ ...(known[d] ?? { name: d, role: "Dependency", url: `https://www.npmjs.com/package/${d}` }), auto: true }));
  return [
    ...installed,
    { name: "shadcn/ui", role: "The CLI that copies the component in, and the cn() class helper", url: "https://ui.shadcn.com", auto: false },
    { name: "Tailwind CSS", role: "Styling, with the Opal theme tokens", url: "https://tailwindcss.com", auto: false },
  ];
}
