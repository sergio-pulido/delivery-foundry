import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AdminSection } from "@/components/features/admin/admin-section";

export default function AdminRolesPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Admin", href: "/admin" }, { label: "Roles" }]} />
      <AdminSection
        title="Roles"
        description="Roles and permissions placeholder page."
      />
    </div>
  );
}
