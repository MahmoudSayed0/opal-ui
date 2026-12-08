import Link from "next/link";
import { ArrowRight, ArrowsLeftRight, Copy, GithubLogo, Palette } from "@phosphor-icons/react/dist/ssr";
import { OpalMark } from "@/components/admin/logo";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { LiveDashboard, Reveal, TaglineReveal } from "@/components/site/landing-client";
import { CopyButton } from "@/app/components/copy-button";
import { docs, REGISTRY_URL, REPO_URL } from "@/lib/docs/components";
import { templates } from "@/lib/templates";
import { RiseText } from "@/registry/opal/rise-text";

export const metadata = {
  title: { absolute: "Opal UI: dashboard components for CRM and admin apps" },
  description: "Open source React components for CRM and admin dashboards: KPI tiles, charts, a pipeline board, notifications and full templates. Copy them in with the shadcn CLI.",
};

const reasons = [
  { icon: Copy, title: "Yours to change", text: "Each component is copied into your project as a file. No package, no lock in." },
  { icon: Palette, title: "Six palettes", text: "Light and dark, and every colour is a token you can edit." },
  { icon: ArrowsLeftRight, title: "Right to left", text: "Built in Arabic and English, so layouts flip correctly." },
];

const install = `npx shadcn@latest add ${REGISTRY_URL}/kpi-tile.json`;

export default function Landing() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SmoothScroll />
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="mx-auto grid w-full max-w-[90rem] grid-cols-[minmax(0,1fr)] justify-items-center gap-7 px-4 pb-16 pt-20 text-center sm:px-6 lg:pt-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-glass-2 px-3 py-1 text-sm font-semibold shadow-[inset_0_0_0_1px_var(--op-line-2)]">
              <span className="size-1.5 rounded-full bg-[var(--op-mint)]" aria-hidden />
              {docs.length} components, free and open source
            </span>
          </Reveal>
          <div className="grid gap-1">
            <RiseText text="Dashboards" delay={0.1} className="text-5xl font-semibold leading-none tracking-[-0.04em] sm:text-7xl" />
            <RiseText as="p" text="that feel alive" delay={0.3} className="text-5xl font-semibold leading-none tracking-[-0.04em] text-muted-foreground sm:text-7xl" />
          </div>
          <Reveal delay={0.5}>
            <p className="max-w-[560px] text-lg text-muted-foreground text-pretty">
              Calm, colourful React components for CRM and admin apps. Copy one in with a single command.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="flex flex-wrap justify-center gap-3">
            <Link href="/components" className="inline-flex h-11 items-center gap-2 rounded-full bg-pill px-5 text-base font-semibold text-on-pill transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98]">
              Browse components
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/templates" className="inline-flex h-11 items-center gap-2 rounded-full bg-glass-2 px-5 text-base font-semibold shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-3">
              View templates
            </Link>
          </Reveal>
          <Reveal delay={0.7} className="w-full min-w-0 max-w-[520px]">
            <div className="flex items-center gap-2 rounded-full bg-[#16151f] py-1.5 pe-1.5 ps-4 text-[#e8e6f3]">
              <span className="text-white/40">$</span>
              <code className="min-w-0 flex-1 truncate text-start font-mono text-[13px]">{install}</code>
              <CopyButton text={install} className="text-white/60 hover:bg-white/10 hover:text-white" />
            </div>
          </Reveal>
        </section>

        <section aria-label="Live example" className="px-4 pb-28 sm:px-6">
          <LiveDashboard />
        </section>

        <section className="mx-auto grid w-full max-w-5xl gap-10 px-4 pb-28 sm:grid-cols-3 sm:px-6">
          {reasons.map(({ icon: I, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="grid content-start gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-well">
                <I className="size-5" weight="bold" />
              </span>
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </section>

        <section className="px-4 pb-28 sm:px-6">
          <TaglineReveal text="Your admin panel should feel as good as the product you sell." />
        </section>

        <section className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 pb-28 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-semibold tracking-[-0.03em]">Start from a template</h2>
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

        <section className="mx-auto w-full max-w-[90rem] px-4 pb-12 sm:px-6">
          <Reveal className="relative grid justify-items-center gap-5 overflow-hidden rounded-[32px] bg-[var(--op-dock)] px-6 py-20 text-center text-[var(--op-on-dock)]">
            <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full opacity-40 blur-[90px]" style={{ background: "linear-gradient(90deg, var(--op-sky), var(--op-mint), var(--op-coral))" }} />
            <OpalMark className="relative size-16" />
            <h2 className="relative max-w-[680px] text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">Build the dashboard your team will enjoy</h2>
            <div className="relative flex flex-wrap justify-center gap-3">
              <Link href="/components" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-base font-semibold text-[#1d1b2e] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98]">
                Get started
                <ArrowRight className="size-4" />
              </Link>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-base font-semibold shadow-[inset_0_0_0_1px_rgba(255,255,255,.18)] transition-colors duration-300 hover:bg-white/15">
                <GithubLogo className="size-4" weight="fill" />
                Star on GitHub
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
