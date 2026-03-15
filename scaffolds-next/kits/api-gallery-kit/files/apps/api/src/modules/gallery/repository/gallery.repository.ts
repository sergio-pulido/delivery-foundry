export type GalleryItem = {
  id: string;
  title: string;
  kind: string;
  linkedMediaId?: string | null;
};

const galleryStore: GalleryItem[] = [];

export function listGalleryItems() {
  return galleryStore;
}

export function createGalleryItem(input: Omit<GalleryItem, "id">) {
  const item: GalleryItem = {
    id: crypto.randomUUID(),
    ...input,
  };

  galleryStore.push(item);
  return item;
}

export function getGalleryItemById(id: string) {
  return galleryStore.find((item) => item.id === id) ?? null;
}
