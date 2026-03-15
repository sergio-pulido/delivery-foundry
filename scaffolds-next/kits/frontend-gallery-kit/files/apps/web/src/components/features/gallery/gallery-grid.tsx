import { GalleryCard } from "@/components/features/gallery/gallery-card";

const demoItems = [
  { id: "1", title: "Artwork 1", subtitle: "Linked example item" },
  { id: "2", title: "Artwork 2", subtitle: "Linked example item" },
  { id: "3", title: "Artwork 3", subtitle: "Linked example item" },
  { id: "4", title: "Artwork 4", subtitle: "Linked example item" },
];

export function GalleryGrid() {
  return (
    <div className="gallery-grid">
      {demoItems.map((item) => (
        <GalleryCard key={item.id} {...item} />
      ))}
    </div>
  );
}
