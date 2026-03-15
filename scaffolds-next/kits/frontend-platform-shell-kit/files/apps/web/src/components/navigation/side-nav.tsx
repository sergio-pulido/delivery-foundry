import Link from "next/link";
import type { ShellSection } from "@/config/navigation";
import { getNavForSection } from "@/config/navigation";

export function SideNav({ section = "workspace" }: { section?: ShellSection }) {
  const navSections = getNavForSection(section);

  return (
    <aside
      className="hidden md:flex w-[240px] flex-col border-r bg-card/50 backdrop-blur-sm flex-shrink-0"
      style={{ borderColor: "var(--border)" }}
      aria-label="Sidebar navigation"
    >
      <div className="flex flex-col gap-6 px-3 py-5 flex-1 overflow-y-auto">
        {navSections.map((navSection, i) => (
          <div key={navSection.label}>
            {i > 0 && <div className="h-px mb-6" style={{ background: "var(--border)" }} />}
            <div className="section-label px-3 mb-2">{navSection.label}</div>
            <nav className="flex flex-col gap-0.5">
              {navSection.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
                >
                  {item.icon && <span className="text-sm opacity-70 group-hover:opacity-100 transition-opacity">{item.icon}</span>}
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>

      {/* Sidebar footer */}
      <div className="p-3" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="rounded-xl p-3" style={{ background: "var(--accent)" }}>
          <p className="section-label mb-1" style={{ marginBottom: "4px" }}>Platform v0.1</p>
          <p className="text-xs text-muted-foreground">Generated scaffold</p>
        </div>
      </div>
    </aside>
  );
}
