import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { PricingCards } from "@/components/features/commerce/pricing-cards";

export default function PricingPage() {
  return (
    <div className="space-y-8">
      <div className="page-header">
        <div className="section-label">Commerce</div>
        <h1 className="page-title">{"{{pricingTitle}}"}</h1>
        <p className="page-description">
          Choose the plan that works best for your needs. All plans include core features.
        </p>
      </div>
      <PricingCards />
    </div>
  );
}
