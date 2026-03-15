import * as React from "react";

export function GalleryCard({ id, title }: { id: string; title: string }) {
  return (
    <div className="gallery-card">
      <h3>{title}</h3>
      <p>ID: {id}</p>
    </div>
  );
}
