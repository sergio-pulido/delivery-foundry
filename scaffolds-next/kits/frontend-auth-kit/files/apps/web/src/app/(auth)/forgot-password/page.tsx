import Link from "next/link";
import { AuthCard } from "@/components/features/auth/auth-card";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset your password"
      description="Enter your email and we'll send you a reset link."
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-body-sm font-semibold text-foreground/80">Email address</label>
          <input id="email" className="input-field" placeholder="name@company.com" type="email" />
        </div>
        <button className="btn-primary w-full" type="submit">Send reset link</button>
      </form>

      <div className="mt-6 text-center">
        <Link href="/sign-in" className="text-body-sm link">← Back to sign in</Link>
      </div>
    </AuthCard>
  );
}
