import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { WelcomePanel } from "@/components/features/dashboard/welcome-panel";
import { MetricCard } from "@/components/features/dashboard/metric-card";
import { QuickActions } from "@/components/features/dashboard/quick-actions";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomePanel />

      {/* Metrics grid */}
      <section>
        <div className="section-label">Key Metrics</div>
        <div className="grid gap-4 md:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <MetricCard
            label="Active Users"
            value="1,247"
            change="+12.5%"
            trend="up"
          />
          <MetricCard
            label="Revenue"
            value="€24,830"
            change="+8.2%"
            trend="up"
          />
          <MetricCard
            label="Conversion"
            value="3.24%"
            change="-0.4%"
            trend="down"
          />
        </div>
      </section>

      {/* Content grid */}
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <QuickActions />
        </div>
        <div className="lg:col-span-2">
          <div className="card card-body h-full">
            <div className="section-label">Recent Activity</div>
            <div className="space-y-4 mt-3">
              {[
                { action: "New user signed up", time: "2 min ago" },
                { action: "Order #1042 completed", time: "18 min ago" },
                { action: "Gallery item published", time: "1 hour ago" },
                { action: "Payment received", time: "3 hours ago" },
              ].map((item) => (
                <div key={item.action} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary/40" />
                    <span className="text-body-sm text-foreground">{item.action}</span>
                  </div>
                  <span className="text-body-sm text-muted-foreground whitespace-nowrap">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
