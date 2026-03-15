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
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 md:px-6 py-12 md:py-16">
        {title && <h1 className="text-display-md text-foreground mb-2">{title}</h1>}
        {description && <p className="text-body-lg text-muted-foreground mb-10">{description}</p>}
        <div className="prose prose-sm text-foreground">{children}</div>
      </div>
    </div>
  );
}
