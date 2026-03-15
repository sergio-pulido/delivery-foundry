import * as React from "react";

export function AccountSection({ 
  title, 
  eyebrow, 
  description, 
  children 
}: { 
  title: string; 
  eyebrow?: string; 
  description?: string; 
  children?: React.ReactNode 
}) {
  return (
    <section>
      {eyebrow && <p>{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {children}
    </section>
  );
}
