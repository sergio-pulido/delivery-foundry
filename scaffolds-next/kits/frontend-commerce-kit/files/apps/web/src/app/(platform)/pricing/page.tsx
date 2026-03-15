import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { PricingCards } from "@/components/features/commerce/pricing-cards";

export default function PricingPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "{{pricingTitle}}" }]} />
      <section className="hero-card">
        <div className="eyebrow">Commerce</div>
        <h1>{{pricingTitle}}</h1>
        <p>Starter pricing and packs page generated from the scaffold system.</p>
      </section>
      <PricingCards />
    </div>
  );
}
