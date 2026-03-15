import type { ReactNode } from "react";

export function LegalShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main className="page-shell">
      <section className="hero-card" style={{ maxWidth: 860 }}>
        <div className="eyebrow">Legal</div>
        <h1>{title}</h1>
        <p>{description}</p>
        {children ? <div style={{ marginTop: 24 }}>{children}</div> : null}
      </section>
    </main>
  );
}
