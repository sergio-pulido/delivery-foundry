import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function WorkspacePage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Workspace" }]} />
      <section className="hero-card">
        <div className="eyebrow">Workspace</div>
        <h1>Workspace</h1>
        <p>
          This page is intentionally lightweight but already wired into the main navigation.
        </p>
      </section>
    </div>
  );
}
