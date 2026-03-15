import { getPackById, listPacks } from "@/modules/billing/repository/billing.repository";

export function getAvailablePacks() {
  return listPacks();
}

export function createPurchasePreview(packId: string) {
  const pack = getPackById(packId);

  if (!pack) return null;

  return {
    packId: pack.id,
    name: pack.name,
    total: pack.price,
    currency: pack.currency,
    credits: pack.credits,
    status: "preview",
  };
}
