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
    <section className="space-y-8">
      <div className="page-header">
        {eyebrow && <div className="section-label">{eyebrow}</div>}
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {children && (
        <div className="card card-body space-y-6">
          {children}
        </div>
      )}

      {/* Placeholder settings section */}
      <div className="card card-body">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-body-md font-semibold text-foreground">Display name</h3>
            <p className="text-body-sm text-muted-foreground mt-0.5">Your publicly visible name</p>
          </div>
          <button className="btn-secondary text-body-sm">Edit</button>
        </div>
        <div className="h-px bg-border my-4" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-body-md font-semibold text-foreground">Email address</h3>
            <p className="text-body-sm text-muted-foreground mt-0.5">Used for notifications and sign-in</p>
          </div>
          <button className="btn-secondary text-body-sm">Change</button>
        </div>
        <div className="h-px bg-border my-4" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-body-md font-semibold text-foreground">Language</h3>
            <p className="text-body-sm text-muted-foreground mt-0.5">Preferred interface language</p>
          </div>
          <button className="btn-secondary text-body-sm">Change</button>
        </div>
      </div>
    </section>
  );
}
