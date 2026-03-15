"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { userMenuItems } from "@/config/navigation";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      {/* Avatar button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center h-8 w-8 rounded-full hero-gradient text-white text-xs font-bold shadow-sm transition-transform hover:scale-105 active:scale-95"
        aria-label="User menu"
      >
        U
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-border bg-card shadow-lg animate-fade-in z-50">
          {/* User info */}
          <div className="p-4 border-b border-border">
            <p className="text-sm font-semibold text-foreground">User Name</p>
            <p className="text-xs text-muted-foreground mt-0.5">user@example.com</p>
          </div>

          {/* Menu links */}
          <div className="p-1.5">
            {userMenuItems.sections.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Logout */}
          <div className="border-t border-border p-1.5">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-50">
              <span className="text-base">🚪</span>
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
