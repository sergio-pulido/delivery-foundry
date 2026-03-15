import {
  createGalleryItem,
  getGalleryItemById,
  listGalleryItems,
} from "@/modules/gallery/repository/gallery.repository";

export function getGalleryItems() {
  return listGalleryItems();
}

export function getGalleryItem(id: string) {
  return getGalleryItemById(id);
}

export function createGalleryEntry(input: {
  title: string;
  linkedMediaId?: string | null;
}) {
  return createGalleryItem({
    title: input.title,
    linkedMediaId: input.linkedMediaId ?? null,
    kind: "{{galleryEntityName}}",
  });
}
