import Link from "next/link";

export function GalleryCard({
  id,
  title,
  subtitle,
}: {
  id: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Link href={`/gallery/${id}`} className="gallery-card">
      <div className="gallery-card__image" />
      <div className="gallery-card__body">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </Link>
  );
}
