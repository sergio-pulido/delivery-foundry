const packs = [
  { title: "Starter Pack", value: "€20", description: "Basic placeholder pack." },
  { title: "Standard Pack", value: "€45", description: "Expanded placeholder pack." },
  { title: "Pro Pack", value: "€90", description: "Highest placeholder pack." },
];

export function PricingCards() {
  return (
    <div className="grid-cards">
      {packs.map((pack) => (
        <article key={pack.title} className="dashboard-card">
          <div className="eyebrow">Pack</div>
          <h3>{pack.title}</h3>
          <p style={{ marginTop: 8, fontWeight: 600 }}>{pack.value}</p>
          <p style={{ marginTop: 8 }}>{pack.description}</p>
        </article>
      ))}
    </div>
  );
}
