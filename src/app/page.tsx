import Link from "next/link";
import { ArrowRight, ArrowsLeftRight, Copy, GithubLogo, Palette, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { OpalMark } from "@/components/admin/logo";
import { SiteHeader } from "@/components/site/site-header";
import { PalettePicker, Showcase, TaglineReveal } from "@/components/site/landing-client";
import { CodeBlock } from "@/app/components/code-block";
import { docs, REGISTRY_URL, REPO_URL } from "@/lib/docs/components";

export const metadata = {
  title: { absolute: "Opal UI: components for CRM and admin apps" },
  description: "Open source dashboard components with glass panes, coloured KPI tiles and pill navigation. Copy them into your React project with one command.",
};

const features = [
  { icon: Copy, title: "Copy, not install", text: "Each component lands in your project as a file you own. Change anything, no package to fight." },
  { icon: Palette, title: "Six palettes, light and dark", text: "Swap the whole look with one attribute on the html tag. Every colour is a token." },
  { icon: ArrowsLeftRight, title: "Right to left ready", text: "Built and tested in Arabic and English, so layouts flip correctly out of the box." },
  { icon: Sparkle, title: "Motion that settles", text: "Counters, sliding pills and drawn charts that respect reduced motion settings." },
];

export default function Landing() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="mx-auto grid w-full max-w-[90rem] grid-cols-[minmax(0,1fr)] gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:pt-20">
          <div className="grid min-w-0 gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-glass-2 px-3 py-1.5 text-xs font-semibold shadow-[inset_0_0_0_1px_var(--op-line-2)]">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden />
              Open source, MIT licensed
            </span>
            <h1 className="max-w-[680px] bg-gradient-to-r from-[var(--op-text)] to-[color-mix(in_srgb,var(--op-text)_55%,transparent)] bg-clip-text text-[2.6rem] font-semibold leading-none tracking-[-0.035em] text-transparent sm:text-6xl">
              Dashboard components
              <br />
              that feel alive
            </h1>
            <p className="max-w-[680px] text-lg text-muted-foreground text-pretty">
              Glass panes, coloured KPI tiles and pill navigation for CRM and admin apps. Add any piece to your React project
              with one command and make it yours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/components" className="inline-flex h-11 items-center gap-2 rounded-full bg-pill px-5 text-base font-semibold text-on-pill transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98]">
                Browse components
                <ArrowRight className="size-4" />
              </Link>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-glass-2 px-5 text-base font-semibold shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-3">
                <GithubLogo className="size-4" />
                GitHub
              </a>
            </div>
            <div className="min-w-0 max-w-[560px]">
              <CodeBlock title="terminal" code={`npx shadcn@latest add ${REGISTRY_URL}/kpi-tile.json`} />
            </div>
          </div>
          <Showcase />
        </section>

        <section className="mx-auto grid w-full max-w-[90rem] gap-4 px-4 pb-24 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {features.map(({ icon: I, title, text }) => (
            <article key={title} className="pane grid content-start gap-3 p-6">
              <span className="grid size-11 place-items-center rounded-full bg-brand-soft text-accent-foreground">
                <I className="size-5" weight="bold" />
              </span>
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{text}</p>
            </article>
          ))}
        </section>

        <section className="px-4 pb-28 sm:px-6">
          <TaglineReveal text="Your admin panel should feel as good as the product you sell." />
        </section>

        <section className="mx-auto grid w-full max-w-[90rem] gap-6 px-4 pb-24 sm:px-6">
          <div className="grid gap-2">
            <h2 className="text-3xl font-semibold tracking-[-0.025em]">Pick a palette</h2>
            <p className="text-muted-foreground">Click one: this whole page switches. In your app it is one attribute.</p>
          </div>
          <PalettePicker />
        </section>

        <section className="mx-auto grid w-full max-w-[90rem] gap-6 px-4 pb-24 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="grid gap-2">
              <h2 className="text-3xl font-semibold tracking-[-0.025em]">Components</h2>
              <p className="text-muted-foreground">{docs.length} pieces today, with more CRM blocks on the way.</p>
            </div>
            <Link href="/components" className="inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-line-2 underline-offset-4 hover:decoration-current">
              See all
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {docs.map((d) => (
              <li key={d.slug}>
                <Link href={`/components/${d.slug}`} className="pane group grid h-full content-start gap-1.5 p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5">
                  <span className="text-xs font-semibold text-accent-foreground">{d.group}</span>
                  <span className="flex items-center justify-between font-semibold">
                    {d.title}
                    <ArrowRight className="size-4 text-faint transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                  <span className="text-sm text-muted-foreground">{d.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-[90rem] px-4 pb-20 sm:px-6">
          <div className="relative grid justify-items-center gap-5 overflow-hidden rounded-[32px] bg-[var(--op-dock)] px-6 py-16 text-center text-[var(--op-on-dock)]">
            <OpalMark className="size-16" />
            <h2 className="max-w-[680px] text-4xl font-semibold tracking-[-0.03em] text-balance">Start with one component today</h2>
            <p className="max-w-[560px] opacity-75">Free and open source under the MIT license. Use it in personal and commercial projects.</p>
            <Link href="/components" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-base font-semibold text-[#1d1b2e] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98]">
              Get started
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex w-full max-w-[90rem] flex-wrap items-center justify-between gap-3 px-4 pb-8 text-sm text-muted-foreground sm:px-6">
        <span className="inline-flex items-center gap-2">
          <OpalMark className="size-5" />
          Opal UI, MIT license
        </span>
        <span className="flex gap-4">
          <Link href="/components" className="hover:text-ink">Components</Link>
          <Link href="/dashboard" className="hover:text-ink">Dashboard example</Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a>
        </span>
      </footer>
    </div>
  );
}
