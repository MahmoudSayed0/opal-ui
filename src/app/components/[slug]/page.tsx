import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CaretRight, MoonStars, ArrowsLeftRight, Package } from "@phosphor-icons/react/dist/ssr";
import { docs, REGISTRY_URL } from "@/lib/docs/components";
import { docIcon, groupTone } from "@/lib/docs/icons";
import { CodeBlock } from "../code-block";
import { Preview } from "../previews";
import { Stage } from "../stage";

interface RegistryItem {
  name: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string }[];
}

/** The registry item and its source files. Cached: they only change when the code does. */
async function loadSource(slug: string) {
  "use cache";
  const raw = await readFile(path.join(process.cwd(), "registry.json"), "utf8");
  const reg = (JSON.parse(raw).items as RegistryItem[]).find((i) => i.name === slug);
  if (!reg) return null;
  const files = await Promise.all(
    reg.files.map(async (f) => ({ name: path.basename(f.path), code: await readFile(path.join(process.cwd(), f.path), "utf8") })),
  );
  return { deps: reg.dependencies ?? [], files };
}

// The whole site reads the theme cookie, so pages render per request.
export const instant = false;

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const d = docs.find((x) => x.slug === slug);
  return d ? { title: d.title, description: d.description } : {};
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const d = docs.find((x) => x.slug === slug);
  const src = d ? await loadSource(slug) : null;
  if (!d || !src) notFound();
  const { deps, files } = src;
  const i = docs.indexOf(d);
  const prev = docs[i - 1];
  const next = docs[i + 1];
  const Icon = docIcon[slug];
  const tone = groupTone[d.group];
  const chip = "inline-flex items-center gap-1.5 rounded-full bg-glass-2 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-[inset_0_0_0_1px_var(--op-line-2)]";
  return (
    <article className="grid gap-12 pb-8 pt-6">
      <header className="grid gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/components" className="hover:text-ink">Components</Link>
          <CaretRight className="size-3.5" />
          <span>{d.group}</span>
        </nav>
        <div className="flex items-center gap-4">
          <span
            className="grid size-14 flex-none place-items-center rounded-[18px] shadow-[inset_0_0_0_1px_var(--op-line-2)]"
            style={{ background: `color-mix(in srgb, ${tone} 55%, transparent)` }}
          >
            {Icon && <Icon className="size-7 text-ink" weight="duotone" />}
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{d.title}</h1>
        </div>
        <p className="max-w-[680px] text-lg text-muted-foreground text-pretty">{d.description}</p>
        <div className="flex flex-wrap gap-2">
          <span className={chip}><MoonStars className="size-3.5" weight="bold" />Light and dark</span>
          <span className={chip}><ArrowsLeftRight className="size-3.5" weight="bold" />Right to left ready</span>
          {deps.map((x) => (
            <span key={x} className={chip}><Package className="size-3.5" weight="bold" /><span className="font-mono">{x}</span></span>
          ))}
        </div>
      </header>

      <section aria-label="Preview">
        <Stage files={files}>
          <Preview slug={slug} />
        </Stage>
      </section>

      <section className="grid max-w-3xl gap-5">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">Installation</h2>
        <ol className="grid gap-6">
          {[
            { title: "Add the Opal theme (once per project)", code: `npx shadcn@latest add ${REGISTRY_URL}/opal-theme.json` },
            { title: `Add ${d.title.toLowerCase()}`, code: `npx shadcn@latest add ${REGISTRY_URL}/${slug}.json` },
          ].map((step, n) => (
            <li key={n} className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 gap-y-2">
              <span className="grid size-8 place-items-center rounded-full bg-pill text-sm font-semibold text-on-pill">{n + 1}</span>
              <p className="self-center font-semibold">{step.title}</p>
              <div className="col-start-2">
                <CodeBlock title="terminal" code={step.code} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <nav aria-label="More components" className="grid gap-3 sm:grid-cols-2">
        {[prev && { d: prev, dir: "Previous" as const }, next && { d: next, dir: "Next" as const }].map((x, k) => {
          if (!x) return <span key={k} className="max-sm:hidden" />;
          const I = docIcon[x.d.slug];
          const isNext = x.dir === "Next";
          return (
            <Link
              key={k}
              href={`/components/${x.d.slug}`}
              className={`pane group flex items-center gap-4 p-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${isNext ? "sm:col-start-2" : ""}`}
            >
              {isNext ? (
                <span className="grid size-11 flex-none place-items-center rounded-[14px]" style={{ background: `color-mix(in srgb, ${groupTone[x.d.group]} 45%, transparent)` }}>
                  {I && <I className="size-5 text-ink" weight="duotone" />}
                </span>
              ) : (
                <ArrowLeft className="size-5 flex-none text-faint transition-transform duration-300 group-hover:-translate-x-1" />
              )}
              <span className={`grid min-w-0 flex-1 gap-0.5 ${isNext ? "text-end" : ""}`}>
                <span className="text-xs font-semibold text-faint">{x.dir}</span>
                <span className="truncate font-semibold">{x.d.title}</span>
              </span>
              {isNext ? (
                <ArrowRight className="size-5 flex-none text-faint transition-transform duration-300 group-hover:translate-x-1" />
              ) : (
                <span className="grid size-11 flex-none place-items-center rounded-[14px]" style={{ background: `color-mix(in srgb, ${groupTone[x.d.group]} 45%, transparent)` }}>
                  {I && <I className="size-5 text-ink" weight="duotone" />}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </article>
  );
}
