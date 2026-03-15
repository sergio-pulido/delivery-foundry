import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AdminSection } from "@/components/features/admin/admin-section";

export default function AdminUsersPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Admin", href: "/admin" }, { label: "Users" }]} />
      <AdminSection
        title="Users"
        description="User management placeholder page."
      />
    </div>
  );
}
