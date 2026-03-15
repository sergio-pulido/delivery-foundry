"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { NavSection } from "@/config/navigation";

export function MobileDrawer({
  open,
  onClose,
  sections,
}: {
  open: boolean;
  onClose: () => void;
  sections: NavSection[];
}) {
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 left-0 z-50 h-full w-72 bg-card border-r border-border shadow-xl"
        style={{ animation: "slide-in-left 0.2s ease-out" }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-border">
          <span className="text-sm font-bold text-foreground">Menu</span>
          <button
            onClick={onClose}
            className="flex items-center justify-center h-8 w-8 rounded-lg transition-colors hover:bg-muted"
            aria-label="Close menu"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        {/* Nav sections */}
        <div className="flex flex-col gap-5 p-4 overflow-y-auto h-[calc(100%-3.5rem)]">
          {sections.map((section) => (
            <div key={section.label}>
              <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70 px-3 mb-2">
                {section.label}
              </div>
              <nav className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-foreground transition-colors hover:bg-muted active:bg-muted"
                  >
                    {item.icon && <span className="text-base">{item.icon}</span>}
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
