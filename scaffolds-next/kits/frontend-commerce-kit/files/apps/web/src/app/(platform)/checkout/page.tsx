import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function CheckoutPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Checkout" }]} />
      <section className="hero-card">
        <div className="eyebrow">Commerce</div>
        <h1>Checkout</h1>
        <p>
          Checkout placeholder. Replace this later with the real payment, redemption, booking, or subscription flow.
        </p>
      </section>
    </div>
  );
}
