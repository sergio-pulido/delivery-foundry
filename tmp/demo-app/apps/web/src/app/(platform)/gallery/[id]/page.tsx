import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { GalleryDetail } from "@/components/features/gallery/gallery-detail";

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="stack-24">
      <Breadcrumbs
        items={[
          { label: "Gallery", href: "/gallery" },
          { label: `Item ${id}` },
        ]}
      />
      <GalleryDetail id={id} />
    </div>
  );
}
