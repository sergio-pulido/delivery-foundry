import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AccountSection } from "@/components/features/account/account-section";

export default function AccountSecurityPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Account", href: "/account/profile" }, { label: "Security" }]} />
      <AccountSection
        eyebrow="Account"
        title="Security"
        description="Password, sessions, MFA, and security preferences belong here."
      />
    </div>
  );
}
