export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent)_0%,_transparent_70%)]" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative z-10 text-center max-w-2xl animate-fade-in">
        {/* Brand mark */}
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl hero-gradient shadow-elevation-3 mb-8">
          <span className="text-xl font-black text-white">
            {"{{appTitle}}".charAt(0).toUpperCase()}
          </span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-foreground mb-6">
          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
          Generated from scaffolds-next
        </div>

        <h1 className="text-display-xl text-foreground mb-4">
          {"{{appTitle}}"}
        </h1>

        <p className="text-body-lg text-muted-foreground mb-10 mx-auto">
          {"{{appDescription}}"}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="/dashboard" className="btn-primary">Open Dashboard</a>
          <a href="/gallery" className="btn-secondary">Browse Gallery</a>
        </div>
      </div>
    </main>
  );
}
