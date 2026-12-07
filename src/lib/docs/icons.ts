import {
  ChartBar,
  DownloadSimple,
  Hash,
  MoonStars,
  Pill,
  SealCheck,
  SquareSplitHorizontal,
  Tag,
  Tray,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { DocEntry } from "./components";

/** One icon per docs page, used in the sidebar, page header and prev/next cards. */
export const docIcon: Record<string, Icon> = {
  installation: DownloadSimple,
  "kpi-tile": ChartBar,
  "status-pill": Tag,
  "empty-state": Tray,
  "count-up": Hash,
  "nav-pills": Pill,
  "segmented-control": SquareSplitHorizontal,
  "theme-toggle": MoonStars,
  "confirm-dialog": SealCheck,
};

/** Each group gets one of the palette's tile colours, so it follows the palette. */
export const groupTone: Record<DocEntry["group"] | "Getting started", string> = {
  "Getting started": "var(--op-primary)",
  "Data display": "var(--op-sky)",
  Navigation: "var(--op-mint)",
  Foundation: "var(--op-lemon)",
  Feedback: "var(--op-coral)",
};
