import type { ReactNode } from "react";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen flex">
      {/* Left panel — Branded gradient */}
      <div className="hidden lg:flex lg:w-1/2 hero-gradient relative items-end p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15),_transparent_60%)]" />
        <div className="relative z-10 max-w-md text-white">
          <h2 className="text-display-md text-white mb-3">
            {"{{appTitle}}"}
          </h2>
          <p className="text-body-lg text-white/70 leading-relaxed">
            {"{{appDescription}}"}
          </p>
        </div>
      </div>

      {/* Right panel — Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 bg-background">
        <div className="w-full max-w-sm animate-fade-in">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <div className="h-9 w-9 rounded-xl hero-gradient flex items-center justify-center shadow-elevation-2 mb-4">
              <span className="text-sm font-black text-white">
                {"{{appTitle}}".charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          <h1 className="text-display-sm text-foreground mb-1">{title}</h1>
          <p className="text-body-md text-muted-foreground mb-8">{description}</p>
          {children}
        </div>
      </div>
    </main>
  );
}
