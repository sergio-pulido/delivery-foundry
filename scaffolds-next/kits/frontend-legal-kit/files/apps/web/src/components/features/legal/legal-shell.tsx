import * as React from "react";

export function LegalShell({ 
  title, 
  description, 
  children 
}: { 
  title?: string; 
  description?: string; 
  children?: React.ReactNode 
}) {
  return (
    <div className="legal-shell">
      {title && <h1>{title}</h1>}
      {description && <p>{description}</p>}
      <main>{children}</main>
    </div>
  );
}
