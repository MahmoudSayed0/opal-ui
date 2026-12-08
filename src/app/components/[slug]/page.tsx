import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CaretRight,
} from "@phosphor-icons/react/dist/ssr";
import { docs, REGISTRY_URL, REPO_URL } from "@/lib/docs/components";
import { CodeBlock } from "../code-block";
import { Preview } from "../previews";
import { Stage } from "../stage";
import { OnThisPage } from "../on-this-page";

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
  const reg = (JSON.parse(raw).items as RegistryItem[]).find(
    (i) => i.name === slug,
  );
  if (!reg) return null;
  const files = await Promise.all(
    reg.files.map(async (f) => ({
      path: f.path,
      name: path.basename(f.path),
      code: await readFile(path.join(process.cwd(), f.path), "utf8"),
    })),
  );
  return { deps: reg.dependencies ?? [], files };
}

// The whole site reads the theme cookie, so pages render per request.
export const instant = false;

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const d = docs.find((x) => x.slug === slug);
  return d ? { title: d.title, description: d.description } : {};
}

export default async function ComponentPage({
  params,
}: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const d = docs.find((x) => x.slug === slug);
  const src = d ? await loadSource(slug) : null;
  if (!d || !src) notFound();
  const { deps, files } = src;
  const i = docs.indexOf(d);
  const prev = docs[i - 1];
  const next = docs[i + 1];
  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
      <article className="grid min-w-0 gap-10 pb-8 pt-6">
        <header className="grid gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link href="/components" className="hover:text-ink">
              Components
            </Link>
            <CaretRight className="size-3.5" />
            <span>{d.group}</span>
          </nav>
          <h1 className="text-4xl font-semibold tracking-[-0.03em]">
            {d.title}
          </h1>
          <p className="max-w-[680px] text-lg text-muted-foreground text-pretty">
            {d.description}
          </p>
        </header>

        <section id="preview" aria-label="Preview" className="scroll-mt-24">
          <Stage files={files}>
            <Preview slug={slug} />
          </Stage>
        </section>

        <section
          id="installation"
          className="grid max-w-3xl scroll-mt-24 gap-5"
        >
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">
            Installation
          </h2>
          <ol className="grid gap-6">
            {[
              {
                title: "Add the Opal theme (once per project)",
                code: `npx shadcn@latest add ${REGISTRY_URL}/opal-theme.json`,
              },
              {
                title: `Add ${d.title.toLowerCase()}`,
                code: `npx shadcn@latest add ${REGISTRY_URL}/${slug}.json`,
              },
            ].map((step, n) => (
              <li
                key={n}
                className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 gap-y-2"
              >
                <span className="grid size-8 place-items-center rounded-full bg-pill text-sm font-semibold text-on-pill">
                  {n + 1}
                </span>
                <p className="self-center font-semibold">{step.title}</p>
                <div className="col-start-2">
                  <CodeBlock title="terminal" code={step.code} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {deps.length > 0 && (
          <section
            id="dependencies"
            className="grid max-w-3xl scroll-mt-24 gap-3"
          >
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">
              Dependencies
            </h2>
            <p className="text-muted-foreground">
              These install with the component:
            </p>
            <ul className="flex flex-wrap gap-2">
              {deps.map((x) => (
                <li key={x}>
                  <a
                    href={`https://www.npmjs.com/package/${x}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block rounded-full bg-glass-2 px-3 py-1 font-mono text-sm shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-3"
                  >
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-label="More components" className="grid gap-3 sm:grid-cols-2">
          {[
            prev && { d: prev, dir: "Previous" as const },
            next && { d: next, dir: "Next" as const },
          ].map((x, k) => {
            if (!x) return <span key={k} className="max-sm:hidden" />;
            const isNext = x.dir === "Next";
            return (
              <Link
                key={k}
                href={`/components/${x.d.slug}`}
                className={`group grid gap-0.5 rounded-[18px] p-4 shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-2 ${isNext ? "text-end sm:col-start-2" : ""}`}
              >
                <span className="text-xs font-semibold text-faint">
                  {x.dir}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${isNext ? "justify-end" : ""}`}
                >
                  {!isNext && (
                    <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                  )}
                  {x.d.title}
                  {isNext && (
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  )}
                </span>
              </Link>
            );
          })}
        </nav>
      </article>
      <aside className="hidden xl:block">
        <div className="sticky top-[96px] pt-6">
          <OnThisPage
            sections={[
              { id: "preview", label: "Preview" },
              { id: "installation", label: "Installation" },
              ...(deps.length
                ? [{ id: "dependencies", label: "Dependencies" }]
                : []),
            ]}
            issueUrl={`${REPO_URL}/issues/new?labels=bug&title=${encodeURIComponent(`[${slug}] `)}`}
            featureUrl={`${REPO_URL}/issues/new?labels=enhancement&title=${encodeURIComponent(`[${slug}] Feature request: `)}`}
            editUrl={`${REPO_URL}/edit/main/${files[0]?.path ?? "registry.json"}`}
          />
        </div>
      </aside>
    </div>
  );
}
