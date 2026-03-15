export function MetricCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <article className="dashboard-card">
      <div className="eyebrow">{label}</div>
      <h3 style={{ marginTop: 8 }}>{value}</h3>
      <p style={{ marginTop: 8 }}>{description}</p>
    </article>
  );
}
