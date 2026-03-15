import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { WalletPanel } from "@/components/features/commerce/wallet-panel";

export default function WalletPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "Wallet" }]} />
      <WalletPanel />
    </div>
  );
}
