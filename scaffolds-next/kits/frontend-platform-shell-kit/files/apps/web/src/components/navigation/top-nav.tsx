import Link from "next/link";
import { primaryNav } from "@/config/navigation";

export function TopNav() {
  return (
    <header className="top-nav">
      <div className="top-nav__inner">
        <Link href="/dashboard" className="top-nav__brand">
          {{appTitle}}
        </Link>

        <nav className="top-nav__links" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="top-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
