import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function AccountSecurityPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Account", href: "/account/profile" }, { label: "Security" }]} />
      <section className="hero-card">
        <div className="eyebrow">Account</div>
        <h1>Security</h1>
        <p>Security settings placeholder.</p>
      </section>
    </div>
  );
}
