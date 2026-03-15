import Link from "next/link";
import { AuthCard } from "@/components/features/auth/auth-card";

export default function SignInPage() {
  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your account to continue."
    >
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-body-sm font-semibold text-foreground/80">Email</label>
          <input id="email" className="input-field" placeholder="name@company.com" type="email" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-body-sm font-semibold text-foreground/80">Password</label>
            <Link href="/forgot-password" className="text-body-sm link">Forgot?</Link>
          </div>
          <input id="password" className="input-field" placeholder="••••••••" type="password" />
        </div>
        <button className="btn-primary w-full" type="submit">Sign in</button>
      </form>

      <div className="mt-6 text-center">
        <span className="text-body-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/sign-up" className="link">Create one</Link>
        </span>
      </div>
    </AuthCard>
  );
}
