import Link from "next/link";
import { accountNav, primaryNav } from "@/config/navigation";

export function SideNav() {
  return (
    <aside className="hidden w-64 border-r bg-background md:flex md:flex-col" aria-label="Sidebar navigation">
      <div className="flex flex-col gap-8 p-6">
        <div className="flex flex-col gap-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Main</div>
          <nav className="flex flex-col gap-1">
            {primaryNav.map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Account</div>
          <nav className="flex flex-col gap-1">
            {accountNav.map((item) => (
              <Link 
                key={item.href} 
                href={item.href} 
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}

