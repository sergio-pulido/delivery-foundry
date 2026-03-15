import Link from "next/link";
import { AuthCard } from "@/components/features/auth/auth-card";

export default function SignInPage() {
  return (
    <AuthCard
      title="Sign in"
      description="Starter authentication screen generated from the scaffold system."
    >
      <form className="stack-16">
        <input className="input" placeholder="Email" type="email" />
        <input className="input" placeholder="Password" type="password" />
        <button className="button-primary" type="submit">Sign in</button>
      </form>

      <div style={{ marginTop: 16, fontSize: 14 }}>
        <Link href="/forgot-password">Forgot password?</Link>
      </div>

      <div style={{ marginTop: 8, fontSize: 14 }}>
        Don’t have an account? <Link href="/sign-up">Sign up</Link>
      </div>
    </AuthCard>
  );
}
