import type { ReactNode } from "react";

export function AdminSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-card">
      <div className="eyebrow">Admin</div>
      <h1>{title}</h1>
      <p>{description}</p>
      {children ? <div style={{ marginTop: 24 }}>{children}</div> : null}
    </section>
  );
}
