import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { docs, REGISTRY_URL } from "@/lib/docs/components";
import { CodeBlock } from "../code-block";
import { Preview } from "../previews";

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
  return (
    <article className="grid gap-8 pt-6">
      <header className="grid max-w-[680px] gap-3">
        <p className="text-sm font-semibold text-accent-foreground">{d.group}</p>
        <h1 className="text-4xl font-semibold tracking-[-0.03em]">{d.title}</h1>
        <p className="text-lg text-muted-foreground text-pretty">{d.description}</p>
      </header>

      <section aria-label="Preview" className="pane flex min-h-[260px] items-center justify-center overflow-hidden p-6 sm:p-10">
        <Preview slug={slug} />
      </section>

      <section className="grid max-w-3xl gap-3">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">Install</h2>
        <CodeBlock title="terminal" code={`npx shadcn@latest add ${REGISTRY_URL}/${slug}.json`} />
        {deps.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Also installs {deps.map((x, i) => (
              <span key={x}>
                {i ? ", " : ""}
                <code className="font-mono">{x}</code>
              </span>
            ))}
            . Needs the Opal theme.
          </p>
        )}
      </section>

      <section className="grid max-w-4xl gap-3">
        <h2 className="text-2xl font-semibold tracking-[-0.02em]">Code</h2>
        {files.map((f) => (
          <CodeBlock key={f.name} title={f.name} code={f.code} />
        ))}
      </section>
    </article>
  );
}
