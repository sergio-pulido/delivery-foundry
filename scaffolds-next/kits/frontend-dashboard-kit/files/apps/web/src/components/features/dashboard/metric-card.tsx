export function MetricCard({
  label,
  value,
  change,
  trend,
}: {
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
}) {
  return (
    <article className="card card-hover card-body group">
      <div className="flex items-start justify-between">
        <span className="text-body-sm text-muted-foreground">{label}</span>
        {change && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
              trend === "up"
                ? "bg-emerald-50 text-emerald-600"
                : trend === "down"
                ? "bg-red-50 text-red-500"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {trend === "up" && "↑"}
            {trend === "down" && "↓"}
            {change}
          </span>
        )}
      </div>
      <div className="mt-3">
        <span className="metric-value">{value}</span>
      </div>
      {/* Subtle progress bar */}
      <div className="mt-4 h-1 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full hero-gradient transition-all duration-500 group-hover:w-4/5"
          style={{ width: "65%" }}
        />
      </div>
    </article>
  );
}
