import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { WelcomePanel } from "@/components/features/dashboard/welcome-panel";

export default function DashboardPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />
      <WelcomePanel />
      <section className="grid-cards">
        <article className="dashboard-card">
          <h3>Overview</h3>
          <p>Starter metrics and summary surfaces belong here.</p>
        </article>
        <article className="dashboard-card">
          <h3>Next steps</h3>
          <p>Use this area for onboarding hints, quick links, or recent entities.</p>
        </article>
      </section>
    </div>
  );
}
