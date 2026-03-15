import { Breadcrumbs } from "@/components/navigation/breadcrumbs";

export default function WalletPage() {
  return (
    <div className="space-y-8">
      <div className="page-header">
        <div className="section-label">Commerce</div>
        <h1 className="page-title">Wallet</h1>
        <p className="page-description">
          Manage your balance, view transactions, and add funds.
        </p>
      </div>

      {/* Balance card */}
      <div className="card relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-5" />
        <div className="relative card-body flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-body-sm text-muted-foreground">Available Balance</p>
            <p className="text-display-lg text-foreground mt-1">€247.50</p>
          </div>
          <button className="btn-primary">Add Funds</button>
        </div>
      </div>

      {/* Transactions */}
      <div className="card">
        <div className="card-body">
          <h2 className="text-body-md font-semibold text-foreground mb-4">Recent Transactions</h2>
          <div className="space-y-0">
            {[
              { label: "Pro Pack purchase", amount: "-€49.00", date: "Mar 14, 2026" },
              { label: "Funds added", amount: "+€200.00", date: "Mar 12, 2026" },
              { label: "Starter Pack purchase", amount: "-€19.00", date: "Mar 10, 2026" },
            ].map((tx) => (
              <div key={tx.label + tx.date} className="flex items-center justify-between py-4 border-b border-border/50 last:border-0">
                <div>
                  <p className="text-body-sm font-medium text-foreground">{tx.label}</p>
                  <p className="text-body-sm text-muted-foreground">{tx.date}</p>
                </div>
                <span className={`text-body-sm font-semibold tabular-nums ${tx.amount.startsWith("+") ? "text-emerald-600" : "text-foreground"}`}>
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
