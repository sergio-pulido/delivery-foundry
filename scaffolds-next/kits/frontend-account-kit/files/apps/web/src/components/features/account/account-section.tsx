import type { ReactNode } from "react";

export function AccountSection({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-card">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{description}</p>
      {children ? <div style={{ marginTop: 24 }}>{children}</div> : null}
    </section>
  );
}
