import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function AccountProfilePage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Account", href: "/account/profile" }, { label: "Profile" }]} />
      <section className="hero-card">
        <div className="eyebrow">Account</div>
        <h1>Profile</h1>
        <p>Profile management placeholder.</p>
      </section>
    </div>
  );
}
