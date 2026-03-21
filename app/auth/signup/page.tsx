import AuthForm from "@/components/AuthForm";
import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="prelogin-page prelogin-page--compact">
      <header className="prelogin-topbar">
        <div className="prelogin-logo">Nervana AI</div>
        <div className="prelogin-actions">
          <Link href="/auth/login" className="prelogin-link-btn prelogin-link-btn--anchor">Sign In</Link>
        </div>
      </header>
      <section className="prelogin-signup-shell">
        <AuthForm mode="signup" />
      </section>
    </main>
  );
}
