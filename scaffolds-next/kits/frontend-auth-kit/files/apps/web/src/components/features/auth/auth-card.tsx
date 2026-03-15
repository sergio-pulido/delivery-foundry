import type { ReactNode } from "react";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="page-shell">
      <section className="hero-card" style={{ maxWidth: 480 }}>
        <div className="eyebrow">{{appTitle}}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        <div style={{ marginTop: 24 }}>{children}</div>
      </section>
    </main>
  );
}
