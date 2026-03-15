import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { GalleryGrid } from "@/components/features/gallery/gallery-grid";

export default function GalleryPage() {
  return (
    <div className="stack-24">
      <Breadcrumbs items={[{ label: "{{galleryTitle}}" }]} />
      <section className="hero-card">
        <div className="eyebrow">Gallery</div>
        <h1>{{galleryTitle}}</h1>
        <p>
          Browse scaffolded gallery items from here. This route is already ready for future domain linking.
        </p>
      </section>
      <GalleryGrid />
    </div>
  );
}
