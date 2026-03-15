const packs = [
  {
    title: "Starter",
    price: "€19",
    period: "/month",
    description: "Perfect for individuals and small projects.",
    features: ["Up to 3 projects", "Basic analytics", "Email support", "1 GB storage"],
    highlighted: false,
  },
  {
    title: "Pro",
    price: "€49",
    period: "/month",
    description: "Best for growing teams and businesses.",
    features: ["Unlimited projects", "Advanced analytics", "Priority support", "25 GB storage", "Custom domain"],
    highlighted: true,
  },
  {
    title: "Enterprise",
    price: "€99",
    period: "/month",
    description: "For large organizations requiring full control.",
    features: ["Everything in Pro", "SSO & SAML", "Dedicated support", "Unlimited storage", "Audit logs", "SLA"],
    highlighted: false,
  },
];

export function PricingCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {packs.map((pack) => (
        <article
          key={pack.title}
          className={`card card-body flex flex-col relative ${
            pack.highlighted
              ? "ring-2 ring-primary shadow-glow-primary"
              : "card-hover"
          }`}
        >
          {pack.highlighted && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center rounded-full hero-gradient px-3 py-1 text-xs font-bold text-white shadow-elevation-2">
                Most Popular
              </span>
            </div>
          )}

          <div className="mb-6">
            <h3 className="text-display-sm text-foreground">{pack.title}</h3>
            <p className="text-body-sm text-muted-foreground mt-1">{pack.description}</p>
          </div>

          <div className="mb-6">
            <span className="text-display-lg text-foreground">{pack.price}</span>
            <span className="text-body-sm text-muted-foreground">{pack.period}</span>
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {pack.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-body-sm text-foreground">
                <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <button
            className={pack.highlighted ? "btn-primary w-full" : "btn-secondary w-full"}
          >
            Get started
          </button>
        </article>
      ))}
    </div>
  );
}
