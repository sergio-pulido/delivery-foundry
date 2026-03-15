"use client";

import { useState } from "react";
import Link from "next/link";
import { primaryNav, type ShellSection, getNavForSection } from "@/config/navigation";
import { NotificationsBell } from "@/components/navigation/notifications-bell";
import { UserMenu } from "@/components/navigation/user-menu";
import { MobileDrawer } from "@/components/navigation/mobile-drawer";

export function TopNav({ section = "workspace" }: { section?: ShellSection }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerSections = getNavForSection(section);

  return (
    <>
      <header className="sticky top-0 z-30 h-14 border-b bg-card/80 backdrop-blur-xl backdrop-saturate-150" style={{ borderColor: "var(--border)" }}>
        <div className="flex h-full items-center justify-between px-4 md:px-6">
          {/* Left: Hamburger (mobile) + Logo */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden flex items-center justify-center h-9 w-9 rounded-xl transition-colors hover:bg-muted"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M3 5h14M3 10h14M3 15h14" />
              </svg>
            </button>

            <Link href="/dashboard" className="flex items-center gap-2.5 group">
              <div className="h-7 w-7 rounded-lg hero-gradient flex items-center justify-center shadow-sm">
                <span className="text-xs font-black text-white">
                  {"{{appTitle}}".charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                {"{{appTitle}}"}
              </span>
            </Link>
          </div>

          {/* Center: Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="btn-ghost text-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Notifications + User Avatar */}
          <div className="flex items-center gap-1">
            <NotificationsBell />
            <UserMenu />
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sections={drawerSections}
      />
    </>
  );
}
