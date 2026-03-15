export type PackRecord = {
  id: string;
  name: string;
  price: number;
  currency: string;
  credits: number;
};

const packStore: PackRecord[] = [
  {
    id: "pack-starter",
    name: "{{defaultPackName}}",
    price: 20,
    currency: "{{currency}}",
    credits: 5,
  },
];

export function listPacks() {
  return packStore;
}

export function getPackById(id: string) {
  return packStore.find((item) => item.id === id) ?? null;
}
