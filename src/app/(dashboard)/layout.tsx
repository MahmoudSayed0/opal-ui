import { AppShell } from "@/components/admin/shell";

// Reads the language cookie (and later the admin session) on every request.
export const instant = false;

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return <AppShell>{children}</AppShell>;
}
