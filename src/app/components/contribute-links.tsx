import { Bug, Lightbulb, PencilSimple } from "@phosphor-icons/react/dist/ssr";

/** Right rail on component pages: GitHub links to report, request or edit. */
export function ContributeLinks({ issueUrl, featureUrl, editUrl }: { issueUrl: string; featureUrl: string; editUrl: string }) {
  const ext = "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-ink";
  return (
    <div className="grid gap-3 text-sm">
      <p className="font-semibold">Contribute</p>
      <a href={issueUrl} target="_blank" rel="noreferrer" className={ext}>
        <Bug className="size-4" />
        Report an issue
      </a>
      <a href={featureUrl} target="_blank" rel="noreferrer" className={ext}>
        <Lightbulb className="size-4" />
        Request a feature
      </a>
      <a href={editUrl} target="_blank" rel="noreferrer" className={ext}>
        <PencilSimple className="size-4" />
        Edit this page
      </a>
    </div>
  );
}
