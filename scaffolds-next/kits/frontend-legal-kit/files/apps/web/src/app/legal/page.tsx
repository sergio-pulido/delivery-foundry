import Link from "next/link";
import { LegalShell } from "@/components/features/legal/legal-shell";

const pages = [
  { title: "Privacy Policy", href: "/legal/privacy", description: "How we collect and use your data." },
  { title: "Terms of Service", href: "/legal/terms", description: "Rules governing use of the platform." },
  { title: "Cookie Policy", href: "/legal/cookies", description: "How we use cookies and tracking." },
];

export default function LegalIndexPage() {
  return (
    <LegalShell title="Legal Center" description="Access our legal and policy documents.">
      <div className="grid gap-4 sm:grid-cols-3 not-prose">
        {pages.map((page) => (
          <Link key={page.href} href={page.href} className="card card-hover card-body group">
            <h3 className="text-body-md font-semibold text-foreground group-hover:text-primary transition-colors">{page.title}</h3>
            <p className="text-body-sm text-muted-foreground mt-1">{page.description}</p>
          </Link>
        ))}
      </div>
    </LegalShell>
  );
}
