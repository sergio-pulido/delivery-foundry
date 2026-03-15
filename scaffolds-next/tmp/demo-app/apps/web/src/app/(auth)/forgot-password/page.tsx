import Link from "next/link";
import { AuthCard } from "@/components/features/auth/auth-card";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset password"
      description="Starter password recovery screen generated from the scaffold system."
    >
      <form className="stack-16">
        <input className="input" placeholder="Email" type="email" />
        <button className="button-primary" type="submit">Send reset link</button>
      </form>

      <div style={{ marginTop: 8, fontSize: 14 }}>
        Back to <Link href="/sign-in">Sign in</Link>
      </div>
    </AuthCard>
  );
}
