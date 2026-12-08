import Link from "next/link";
import { ArrowRight, CaretDown, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { OpalMark } from "@/components/admin/logo";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Bento, HeroShot, PalettePicker, Reveal, TaglineReveal } from "@/components/site/landing-client";
import { CodeBlock } from "@/app/components/code-block";
import { docs, REGISTRY_URL, REPO_URL } from "@/lib/docs/components";
import { palettes } from "@/lib/prefs";
import { templates } from "@/lib/templates";

export const metadata = {
  title: { absolute: "Opal UI: dashboard components for CRM and admin apps" },
  description: "Open source React components for CRM and admin dashboards: KPI tiles, charts, a pipeline board, notifications and full templates. Copy them in with the shadcn CLI.",
};

const steps = [
  { title: "Set up shadcn", text: "Any React project with Tailwind CSS 4.", code: "npx shadcn@latest init" },
  { title: "Add the Opal theme", text: "Tokens, palettes, light and dark.", code: `npx shadcn@latest add ${REGISTRY_URL}/opal-theme.json` },
  { title: "Add a component", text: "It lands in your project as a file you own.", code: `npx shadcn@latest add ${REGISTRY_URL}/pipeline-board.json` },
];

const faqs = [
  { q: "Is Opal UI free?", a: "Yes. It is open source under the MIT license, so you can use it in personal and commercial projects." },
  { q: "What do I need to use it?", a: "React 19, Tailwind CSS 4 and the shadcn CLI. Components install with one command and their dependencies (Motion, Phosphor icons) come with them." },
  { q: "Does it only work with Next.js?", a: "No. The components are plain React with no Next.js imports. Next.js, Vite and other React setups all work." },
  { q: "Can I change the colours?", a: "Every colour is a CSS variable. Pick one of the six palettes with data-palette on the html tag, or copy a palette block and make your own." },
  { q: "Does it support right to left languages?", a: "Yes. The kit was built and tested in Arabic and English, so layouts, charts and animations flip correctly." },
  { q: "How do I update a component later?", a: "Run the same add command again. Because the code lives in your project, you decide what to keep from the new version." },
];

export default function Landing() {
  const stats = [
    { value: String(docs.length), label: "components" },
    { value: String(templates.length), label: "full templates" },
    { value: String(palettes.length), label: "palettes" },
    { value: "2", label: "themes, light and dark" },
    { value: "MIT", label: "free and open source" },
  ];
  return (
    <div className="flex min-h-dvh flex-col">
      <SmoothScroll />
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-[90rem] justify-items-center gap-8 px-4 pb-12 pt-16 text-center sm:px-6 lg:pt-24">
          <Link
            href="/components"
            className="inline-flex items-center gap-2 rounded-full bg-glass-2 py-1 pe-3 ps-1 text-sm font-semibold shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-3"
          >
            <span className="rounded-full bg-pill px-2 py-0.5 text-xs text-on-pill">New</span>
            Pipeline board, notifications and the Sales CRM template
            <ArrowRight className="size-3.5" />
          </Link>
          <h1 className="max-w-[680px] bg-gradient-to-r from-[var(--op-text)] to-[color-mix(in_srgb,var(--op-text)_55%,transparent)] bg-clip-text text-5xl font-semibold leading-none tracking-[-0.04em] text-transparent text-balance sm:text-6xl">
            The dashboard kit
            <br />
            for CRM and admin apps
          </h1>
          <p className="max-w-[680px] text-lg text-muted-foreground text-pretty">
            Charts, KPI tiles, a pipeline board, notifications and full templates, made of glass and soft motion. Copy any piece into your React project with one command.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/components" className="inline-flex h-11 items-center gap-2 rounded-full bg-pill px-5 text-base font-semibold text-on-pill transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98]">
              Browse components
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/templates" className="inline-flex h-11 items-center gap-2 rounded-full bg-glass-2 px-5 text-base font-semibold shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-3">
              View templates
            </Link>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6">
          <HeroShot />
        </section>

        {/* Real numbers */}
        <section aria-label="Opal UI in numbers" className="mx-auto w-full max-w-[90rem] px-4 pb-24 sm:px-6">
          <dl className="pane grid grid-cols-2 sm:grid-cols-5">
            {stats.map((s, i) => (
              <div key={s.label} className={`grid gap-1 p-6 text-center ${i ? "sm:border-s sm:border-line" : ""} ${i > 1 ? "max-sm:border-t max-sm:border-line" : ""} ${i % 2 === 1 ? "max-sm:border-s max-sm:border-line" : ""} ${i === stats.length - 1 ? "max-sm:col-span-2" : ""}`}>
                <dd className="text-4xl font-semibold tracking-[-0.03em]">{s.value}</dd>
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* Live bento */}
        <section className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 pb-28 sm:px-6">
          <Reveal className="grid max-w-[680px] gap-3">
            <p className="text-sm font-semibold text-accent-foreground">Live, not screenshots</p>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] text-balance">Everything a sales dashboard needs</h2>
            <p className="text-lg text-muted-foreground text-pretty">Every block below is the real component. Hover the chart, drag a deal, switch the theme.</p>
          </Reveal>
          <Bento />
        </section>

        {/* How it works */}
        <section className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 pb-28 sm:px-6">
          <Reveal className="grid max-w-[680px] gap-3">
            <h2 className="text-4xl font-semibold tracking-[-0.03em]">Three commands to start</h2>
            <p className="text-lg text-muted-foreground">No package to install and no lock in. The code is yours from the first command.</p>
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="pane grid min-w-0 content-start gap-4 p-5">
                <div className="grid min-w-0 gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-full bg-pill text-sm font-semibold text-on-pill">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="text-sm text-muted-foreground">{s.text}</p>
                    </div>
                  </div>
                  <CodeBlock title="terminal" code={s.code} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="px-4 pb-28 sm:px-6">
          <TaglineReveal text="Your admin panel should feel as good as the product you sell." />
        </section>

        {/* Templates */}
        <section className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 pb-28 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="grid max-w-[680px] gap-3">
              <h2 className="text-4xl font-semibold tracking-[-0.03em]">Start from a template</h2>
              <p className="text-lg text-muted-foreground">Whole dashboards with their own layouts. Open one live, then copy its folder.</p>
            </div>
            <Link href="/templates" className="inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-line-2 underline-offset-4 hover:decoration-current">
              All templates
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-2">
            {templates.map((t, i) => (
              <Reveal key={t.slug} delay={i * 0.08}>
                <Link href={t.href} className="pane group grid gap-4 overflow-hidden p-3">
                  <span className="block overflow-hidden rounded-[20px] shadow-[inset_0_0_0_1px_var(--op-line)]">
                    {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
                    <img src={t.image} alt={`${t.title} template`} className="aspect-[1440/813] w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]" />
                  </span>
                  <span className="flex items-center justify-between gap-3 px-3 pb-2">
                    <span className="grid gap-0.5">
                      <b className="text-lg font-semibold">{t.title}</b>
                      <span className="text-sm text-muted-foreground">{t.tags.join(", ")}</span>
                    </span>
                    <ArrowRight className="size-5 text-faint transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Palettes */}
        <section className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 pb-28 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
          <Reveal className="grid max-w-[560px] gap-3">
            <h2 className="text-4xl font-semibold tracking-[-0.03em]">Six palettes, one attribute</h2>
            <p className="text-lg text-muted-foreground">Pick one and this whole page changes. In your app it is <code className="font-mono text-base">data-palette</code> on the html tag, and every colour is a token you can edit.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <PalettePicker />
          </Reveal>
        </section>

        {/* FAQ */}
        <section className="mx-auto grid w-full max-w-4xl gap-8 px-4 pb-28 sm:px-6">
          <Reveal className="grid gap-3 text-center">
            <h2 className="text-4xl font-semibold tracking-[-0.03em]">Questions</h2>
          </Reveal>
          <div className="grid gap-3">
            {faqs.map((f) => (
              <details key={f.q} className="pane group p-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[inherit] px-5 py-4 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[var(--op-primary)]">
                  {f.q}
                  <CaretDown className="size-4 flex-none transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-muted-foreground text-pretty">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing call to action */}
        <section className="mx-auto w-full max-w-[90rem] px-4 pb-12 sm:px-6">
          <div className="relative grid justify-items-center gap-5 overflow-hidden rounded-[32px] bg-[var(--op-dock)] px-6 py-20 text-center text-[var(--op-on-dock)]">
            <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full opacity-40 blur-[90px]" style={{ background: "linear-gradient(90deg, var(--op-sky), var(--op-mint), var(--op-coral))" }} />
            <OpalMark className="relative size-16" />
            <h2 className="relative max-w-[680px] text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">Build the dashboard your team will enjoy</h2>
            <p className="relative max-w-[560px] opacity-75">Free and open source. Start with one component, or a whole template.</p>
            <div className="relative flex flex-wrap justify-center gap-3">
              <Link href="/components" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-base font-semibold text-[#1d1b2e] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98]">
                Browse components
                <ArrowRight className="size-4" />
              </Link>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-base font-semibold shadow-[inset_0_0_0_1px_rgba(255,255,255,.18)] transition-colors duration-300 hover:bg-white/15">
                <GithubLogo className="size-4" weight="fill" />
                Star on GitHub
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
