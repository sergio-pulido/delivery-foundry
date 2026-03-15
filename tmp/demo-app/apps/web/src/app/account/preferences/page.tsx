import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AccountSection } from "@/components/features/account/account-section";

export default function AccountPreferencesPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Account", href: "/account/profile" }, { label: "Preferences" }]} />
      <AccountSection
        eyebrow="Account"
        title="Preferences"
        description="User-level preferences, locale, notifications, and similar settings belong here."
      />
    </div>
  );
}
