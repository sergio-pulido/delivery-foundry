import Link from "next/link";

export function GalleryCard({ id, title }: { id: string; title: string }) {
  return (
    <Link href={`/gallery/${id}`} className="group">
      <article className="card card-hover overflow-hidden">
        {/* Image placeholder with gradient */}
        <div className="aspect-[4/3] bg-gradient-to-br from-muted to-accent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/5 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl opacity-20 group-hover:scale-110 transition-transform duration-300">🎨</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-body-sm font-semibold text-foreground group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-body-sm text-muted-foreground mt-1">ID: {id}</p>
        </div>
      </article>
    </Link>
  );
}
