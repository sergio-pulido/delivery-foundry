import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/shell/app-shell";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <AppShell section="account">{children}</AppShell>;
}
