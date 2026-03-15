import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { GalleryGrid } from "@/components/features/gallery/gallery-grid";

export default function GalleryPage() {
  return (
    <div className="space-y-8">
      <div className="page-header">
        <div className="section-label">Gallery</div>
        <h1 className="page-title">{"{{galleryTitle}}"}</h1>
        <p className="page-description">
          Browse and discover items in the gallery. Each item links to its own detail page.
        </p>
      </div>
      <GalleryGrid />
    </div>
  );
}
