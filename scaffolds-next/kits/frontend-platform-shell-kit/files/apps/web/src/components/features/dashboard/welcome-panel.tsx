export function WelcomePanel() {
  return (
    <section className="hero-card hero-card--premium">
      <div className="hero-card__badge">Platform Overview</div>
      <div className="stack-12">
        <h2 className="display-sm">{{dashboardTitle}}</h2>
        <p className="text-muted max-w-600">
          Welcome to your new platform. This layout is designed to be highly functional 
          and ready for your custom business logic. You'll find navigation, 
          account management, and feature modules already wired up.
        </p>
      </div>
    </section>
  );
}
