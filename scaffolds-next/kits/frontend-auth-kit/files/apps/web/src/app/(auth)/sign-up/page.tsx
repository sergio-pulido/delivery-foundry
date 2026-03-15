import Link from "next/link";
import { AuthCard } from "@/components/features/auth/auth-card";

export default function SignUpPage() {
  return (
    <AuthCard
      title="Create your account"
      description="Get started with your free account today."
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-body-sm font-semibold text-foreground/80">Full name</label>
          <input id="name" className="input-field" placeholder="Your full name" type="text" />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-body-sm font-semibold text-foreground/80">Email</label>
          <input id="email" className="input-field" placeholder="name@company.com" type="email" />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-body-sm font-semibold text-foreground/80">Password</label>
          <input id="password" className="input-field" placeholder="At least 8 characters" type="password" />
        </div>
        <button className="btn-primary w-full" type="submit">Create account</button>
      </form>

      <p className="mt-4 text-body-sm text-muted-foreground text-center">
        By signing up, you agree to our{" "}
        <Link href="/legal/terms" className="link">Terms</Link> and{" "}
        <Link href="/legal/privacy" className="link">Privacy Policy</Link>.
      </p>

      <div className="mt-6 text-center">
        <span className="text-body-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/sign-in" className="link">Sign in</Link>
        </span>
      </div>
    </AuthCard>
  );
}
