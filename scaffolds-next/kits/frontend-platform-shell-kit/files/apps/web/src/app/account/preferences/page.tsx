import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function AccountPreferencesPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Account", href: "/account/profile" }, { label: "Preferences" }]} />
      <section className="hero-card">
        <div className="eyebrow">Account</div>
        <h1>Preferences</h1>
        <p>Preferences placeholder.</p>
      </section>
    </div>
  );
}
