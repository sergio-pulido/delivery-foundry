import Link from "next/link";
import { AuthCard } from "@/components/features/auth/auth-card";

export default function SignUpPage() {
  return (
    <AuthCard
      title="Sign up"
      description="Starter registration screen generated from the scaffold system."
    >
      <form className="stack-16">
        <input className="input" placeholder="Full name" />
        <input className="input" placeholder="Email" type="email" />
        <input className="input" placeholder="Password" type="password" />
        <button className="button-primary" type="submit">Create account</button>
      </form>

      <div style={{ marginTop: 8, fontSize: 14 }}>
        Already have an account? <Link href="/sign-in">Sign in</Link>
      </div>
    </AuthCard>
  );
}
