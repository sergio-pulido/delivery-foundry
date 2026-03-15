import type { ReactNode } from "react";
import type { ShellSection } from "@/config/navigation";
import { TopNav } from "@/components/navigation/top-nav";
import { SideNav } from "@/components/navigation/side-nav";

export function AppShell({
  children,
  section = "workspace",
}: {
  children: ReactNode;
  section?: ShellSection;
}) {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <TopNav section={section} />
      <div className="flex">
        <SideNav section={section} />
        <main className="flex-1 min-h-[calc(100vh-3.5rem)] overflow-y-auto">
          <div className="page-container animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
