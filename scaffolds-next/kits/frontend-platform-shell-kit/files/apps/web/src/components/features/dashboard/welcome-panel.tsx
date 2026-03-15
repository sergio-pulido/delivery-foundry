export function WelcomePanel() {
  return (
    <section className="relative overflow-hidden rounded-2xl hero-gradient p-8 md:p-10 text-white">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4" />

      <div className="relative z-10 max-w-xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-xs font-semibold uppercase tracking-widest mb-4">
          <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
          Platform Overview
        </div>
        <h2 className="text-display-md text-white mb-3">
          {"{{dashboardTitle}}"}
        </h2>
        <p className="text-body-md text-white/75 leading-relaxed max-w-lg">
          Welcome to your platform. Navigation, account management, and feature modules are already wired up and ready for your custom business logic.
        </p>
      </div>
    </section>
  );
}
