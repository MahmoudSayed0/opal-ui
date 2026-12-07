import {
  ChartBar,
  ClipboardText,
  ClockCounterClockwise,
  Megaphone,
  SquaresFour,
  Star,
  Tag,
  UserPlus,
  Users,
  Wrench,
  type Icon,
} from "@phosphor-icons/react";
import { applications, orders } from "@/lib/mock-data";

import type { Dictionary } from "@/lib/i18n/dictionaries";

export interface NavItem {
  href: string;
  label: keyof Dictionary["nav"];
  icon: Icon;
  badge?: number;
  soon?: boolean;
}

const pendingApplications = applications.filter((a) => a.status === "pending").length;
const needsAttention = orders.filter(
  (o) =>
    (o.status === "awaiting_offers" && o.offers.length === 0) ||
    o.cancellation?.status === "pending",
).length;

export const mainNav: NavItem[] = [
  { href: "/dashboard", label: "overview", icon: SquaresFour },
  { href: "/orders", label: "orders", icon: ClipboardText, badge: needsAttention },
  { href: "/applications", label: "applications", icon: UserPlus, badge: pendingApplications },
  { href: "/providers", label: "providers", icon: Wrench },
  { href: "/audit", label: "audit", icon: ClockCounterClockwise },
];

export const laterNav: NavItem[] = [
  { href: "/customers", label: "customers", icon: Users, soon: true },
  { href: "/reviews", label: "reviews", icon: Star, soon: true },
  { href: "/categories", label: "categories", icon: Tag, soon: true },
  { href: "/broadcast", label: "broadcast", icon: Megaphone, soon: true },
  { href: "/reports", label: "reports", icon: ChartBar, soon: true },
];
