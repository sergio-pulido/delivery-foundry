import Link from "next/link";
import { accountNav, primaryNav } from "@/config/navigation";

export function SideNav() {
  return (
    <aside className="side-nav" aria-label="Sidebar navigation">
      <div className="side-nav__section">
        <div className="side-nav__heading">Main</div>
        <nav className="side-nav__links">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="side-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="side-nav__section">
        <div className="side-nav__heading">Account</div>
        <nav className="side-nav__links">
          {accountNav.map((item) => (
            <Link key={item.href} href={item.href} className="side-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
