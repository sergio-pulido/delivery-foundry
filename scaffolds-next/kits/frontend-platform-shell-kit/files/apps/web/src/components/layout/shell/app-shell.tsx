import type { ReactNode } from "react";
import { TopNav } from "@/components/navigation/top-nav";
import { SideNav } from "@/components/navigation/side-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-accent/50">
      <TopNav />
      <div className="flex h-[calc(100vh-72px)] overflow-hidden">
        <SideNav />
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

