import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AccountSection } from "@/components/features/account/account-section";

export default function AccountProfilePage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Account", href: "/account/profile" }, { label: "Profile" }]} />
      <AccountSection
        eyebrow="Account"
        title="Profile"
        description="Basic profile management area for the generated platform."
      />
    </div>
  );
}
