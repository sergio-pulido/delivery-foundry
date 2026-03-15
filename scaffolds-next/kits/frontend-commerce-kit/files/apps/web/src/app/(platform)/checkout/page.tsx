import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function CheckoutPage() {
  return (
    <div className="space-y-8">
      <div className="page-header">
        <div className="section-label">Commerce</div>
        <h1 className="page-title">Checkout</h1>
        <p className="page-description">
          Complete your order. Review items and confirm payment details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Order form */}
        <div className="lg:col-span-3 card card-body space-y-5">
          <h2 className="text-display-sm text-foreground">Billing Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-body-sm font-semibold text-foreground/80">First name</label>
              <input className="input-field" placeholder="First name" />
            </div>
            <div className="space-y-2">
              <label className="text-body-sm font-semibold text-foreground/80">Last name</label>
              <input className="input-field" placeholder="Last name" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-body-sm font-semibold text-foreground/80">Email</label>
            <input className="input-field" placeholder="name@company.com" type="email" />
          </div>
          <button className="btn-primary w-full sm:w-auto">Complete Order</button>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="card card-body space-y-4 sticky top-20">
            <h3 className="text-body-md font-semibold text-foreground">Order Summary</h3>
            <div className="h-px bg-border" />
            <div className="flex justify-between text-body-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground font-medium">€49.00</span>
            </div>
            <div className="flex justify-between text-body-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="text-foreground font-medium">€10.29</span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between">
              <span className="text-body-md font-semibold text-foreground">Total</span>
              <span className="text-display-sm text-foreground">€59.29</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
