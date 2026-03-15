export function WelcomePanel() {
  return (
    <section className="hero-card">
      <div className="eyebrow">Dashboard</div>
      <h2>{{dashboardTitle}}</h2>
      <p>
        This scaffold already includes the platform shell, navigation, account routes,
        breadcrumbs, and starter dashboard surfaces.
      </p>
    </section>
  );
}
