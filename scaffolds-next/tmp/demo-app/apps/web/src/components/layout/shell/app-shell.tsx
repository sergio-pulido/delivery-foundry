import type { ReactNode } from "react";
import { TopNav } from "@/components/navigation/top-nav";
import { SideNav } from "@/components/navigation/side-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <TopNav />
      <div className="app-shell__body">
        <SideNav />
        <main className="app-shell__content">{children}</main>
      </div>
    </div>
  );
}
