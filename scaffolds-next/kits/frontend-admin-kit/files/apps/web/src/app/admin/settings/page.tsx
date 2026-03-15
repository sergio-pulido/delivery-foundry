import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AdminSection } from "@/components/features/admin/admin-section";

export default function AdminSettingsPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Admin", href: "/admin" }, { label: "Settings" }]} />
      <AdminSection
        title="Settings"
        description="Admin settings placeholder page."
      />
    </div>
  );
}
