import type { ReactNode } from "react";

export function AdminSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="space-y-8">
      <div className="page-header">
        <div className="section-label">Administration</div>
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {children && (
        <div className="card card-body space-y-6">
          {children}
        </div>
      )}

      {/* Placeholder admin content */}
      <div className="card card-body">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>System Status</h3>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>All services operational</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: "#ecfdf5", color: "#059669" }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#059669" }} />
            Healthy
          </span>
        </div>
        <div className="h-px my-4" style={{ background: "var(--border)" }} />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Active Users</h3>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>Currently online</p>
          </div>
          <span className="text-sm font-bold" style={{ color: "var(--foreground)" }}>42</span>
        </div>
        <div className="h-px my-4" style={{ background: "var(--border)" }} />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Last Deployment</h3>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>Production environment</p>
          </div>
          <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>2 hours ago</span>
        </div>
      </div>
    </section>
  );
}
