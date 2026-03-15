import Link from "next/link";
import { primaryNav } from "@/config/navigation";

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 h-[72px] border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 md:px-8">
        <Link href="/dashboard" className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          {{appTitle}}
        </Link>
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

