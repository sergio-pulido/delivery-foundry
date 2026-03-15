import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { WelcomePanel } from "@/components/features/dashboard/welcome-panel";
import { MetricCard } from "@/components/features/dashboard/metric-card";
import { QuickActions } from "@/components/features/dashboard/quick-actions";

export default function DashboardPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />
      <WelcomePanel />
      <section className="grid-cards">
        <MetricCard
          label="Status"
          value="{{dashboardTitle}}"
          description="This is a scaffolded dashboard metric card."
        />
        <MetricCard
          label="Readiness"
          value="Starter"
          description="The dashboard is intentionally generic and ready for domain-specific extension."
        />
        <QuickActions />
        <article className="dashboard-card">
          <h3>Recent activity</h3>
          <p style={{ marginTop: 12 }}>
            Replace this panel with real recent entities, bookings, orders, artworks, or tasks depending on the product.
          </p>
        </article>
      </section>
    </div>
  );
}
