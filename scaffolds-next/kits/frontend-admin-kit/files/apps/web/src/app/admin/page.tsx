import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AdminSection } from "@/components/features/admin/admin-section";

export default function AdminPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Admin" }]} />
      <AdminSection
        title="Admin"
        description="Starter backoffice area generated from the scaffold system."
      />
    </div>
  );
}
