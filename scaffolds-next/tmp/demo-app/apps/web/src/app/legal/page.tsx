import Link from "next/link";
import { LegalShell } from "@/components/features/legal/legal-shell";

export default function LegalIndexPage() {
  return (
    <LegalShell
      title="Legal center"
      description="Access the scaffolded legal pages from here."
    >
      <ul className="stack-16">
        <li><Link href="/legal/privacy">Privacy policy</Link></li>
        <li><Link href="/legal/terms">Terms of service</Link></li>
        <li><Link href="/legal/cookies">Cookies policy</Link></li>
      </ul>
    </LegalShell>
  );
}
