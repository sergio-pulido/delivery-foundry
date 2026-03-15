export function GalleryDetail({ id }: { id: string }) {
  return (
    <section className="hero-card">
      <div className="eyebrow">Gallery item</div>
      <h1>Artwork {id}</h1>
      <p>
        This is a scaffolded detail page ready to be linked later to artist, session, model, or media relationships.
      </p>
      <div className="gallery-card__image" style={{ marginTop: 24, minHeight: 320 }} />
    </section>
  );
}
