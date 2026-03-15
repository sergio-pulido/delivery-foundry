import { WelcomePanel } from "@/components/features/dashboard/welcome-panel";

export default function PlatformHomePage() {
  return (
    <div className="stack-24">
      <WelcomePanel />
      <section className="grid-cards">
        <article className="dashboard-card">
          <h3>Quick actions</h3>
          <p>Start from here and replace these starter cards with real product actions.</p>
        </article>
        <article className="dashboard-card">
          <h3>Recent activity</h3>
          <p>This is a placeholder panel to make the scaffold feel like a usable platform immediately.</p>
        </article>
      </section>
    </div>
  );
}
