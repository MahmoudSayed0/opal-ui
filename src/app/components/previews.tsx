"use client";

import { useState } from "react";
import { CheckCircle, HourglassMedium, MagnifyingGlass, PaperPlaneTilt, XCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog, type ConfirmOptions } from "@/registry/opal/confirm-dialog";
import { CountUp } from "@/registry/opal/count-up";
import { EmptyState } from "@/registry/opal/empty-state";
import { Equaliser, KpiTile, MiniBars, MiniRing, Sparkline } from "@/registry/opal/kpi-tile";
import { NavPills } from "@/registry/opal/nav-pills";
import { SegmentedControl } from "@/registry/opal/segmented-control";
import { StatusDot, StatusPill } from "@/registry/opal/status-pill";
import { DocsThemeToggle } from "./theme";

function KpiPreview() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 xl:grid-cols-4">
      <KpiTile index={0} tone="sky" label="New leads today" value={48} delta={0.214} note="vs yesterday" chart={<MiniBars values={[31, 39, 48]} />} footer="See leads" />
      <KpiTile index={1} tone="mint" label="Win rate" value={0.372} format={(n) => `${(n * 100).toFixed(1)}%`} delta={-0.018} deltaPoints note="vs last week" chart={<Sparkline values={[0.41, 0.36, 0.39, 0.35, 0.38, 0.37]} />} footer="See deals" />
      <KpiTile index={2} tone="lemon" label="Open tickets" value={17} note="5 waiting on you" chart={<MiniRing share={0.71} />} footer="Open inbox" />
      <KpiTile index={3} tone="coral" label="First reply" value={23} format={(n) => `${Math.round(n)} min`} note="median this week" chart={<Equaliser values={[0.4, 0.55, 0.35, 0.7, 0.5, 0.62, 0.45, 0.8, 0.58, 0.66, 0.5, 0.9]} />} footer="See team" />
    </div>
  );
}

function StatusPreview() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-2">
        <StatusPill tone="success" icon={CheckCircle}>Won</StatusPill>
        <StatusPill tone="warning" icon={HourglassMedium}>Negotiation</StatusPill>
        <StatusPill tone="info" icon={PaperPlaneTilt}>Proposal sent</StatusPill>
        <StatusPill tone="danger" icon={XCircle}>Lost</StatusPill>
        <StatusPill tone="brand">New</StatusPill>
        <StatusPill tone="neutral">Archived</StatusPill>
      </div>
      <div className="flex flex-wrap gap-5">
        <StatusDot tone="success" icon={CheckCircle}>Paid</StatusDot>
        <StatusDot tone="warning" icon={HourglassMedium}>Due in 3 days</StatusDot>
        <StatusDot tone="danger">Overdue</StatusDot>
      </div>
    </div>
  );
}

function NavPreview() {
  const [v, setV] = useState("deals");
  return (
    <NavPills
      value={v}
      onSelect={setV}
      items={[
        { value: "overview", label: "Overview" },
        { value: "deals", label: "Deals", badge: 12 },
        { value: "contacts", label: "Contacts" },
        { value: "inbox", label: "Inbox", badge: 3 },
        { value: "reports", label: "Reports" },
      ]}
    />
  );
}

function SegmentedPreview() {
  const [v, setV] = useState<"all" | "open" | "won" | "lost">("open");
  return (
    <SegmentedControl
      value={v}
      onChange={setV}
      label="Deal stage"
      segments={[
        { value: "all", label: "All", count: 86 },
        { value: "open", label: "Open", count: 41 },
        { value: "won", label: "Won", count: 32 },
        { value: "lost", label: "Lost", count: 13 },
      ]}
    />
  );
}

function ConfirmPreview() {
  const [o, setO] = useState<ConfirmOptions | null>(null);
  return (
    <>
      <Button
        variant="destructive"
        onClick={() =>
          setO({
            title: "Close this deal as lost?",
            description: "The deal leaves the pipeline. You can reopen it from the archive.",
            confirmLabel: "Close as lost",
            tone: "danger",
            reasonLabel: "Reason",
            reasonPlaceholder: "For example: went with a competitor",
            onConfirm: () => {},
          })
        }
      >
        Close deal
      </Button>
      <ConfirmDialog options={o} onClose={() => setO(null)} />
    </>
  );
}

export const previews: Record<string, () => React.ReactNode> = {
  "kpi-tile": KpiPreview,
  "status-pill": StatusPreview,
  "empty-state": () => (
    <EmptyState
      className="pane w-full max-w-md"
      icon={<MagnifyingGlass className="size-6" />}
      title="No contacts match"
      description="Try another name or clear the filters."
      action={<Button variant="outline" size="sm">Clear filters</Button>}
    />
  ),
  "count-up": () => (
    <p className="text-5xl font-semibold tracking-tight">
      <CountUp value={128430} format={(n) => `$${Math.round(n).toLocaleString("en-US")}`} duration={1.6} />
    </p>
  ),
  "nav-pills": NavPreview,
  "segmented-control": SegmentedPreview,
  "theme-toggle": () => (
    <div className="flex items-center gap-3 rounded-full bg-[var(--op-dock)] p-1.5 text-[var(--op-on-dock)]">
      <DocsThemeToggle />
    </div>
  ),
  "confirm-dialog": ConfirmPreview,
};

export function Preview({ slug }: { slug: string }) {
  const P = previews[slug];
  return P ? <P /> : null;
}
