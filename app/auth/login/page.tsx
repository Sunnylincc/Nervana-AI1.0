import AuthForm from "@/components/AuthForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="prelogin-page">
      <div className="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb--1" />
        <div className="bg-orb bg-orb--2" />
        <div className="bg-orb bg-orb--3" />
        <div className="bg-orb bg-orb--4" />
        <div className="bg-orb bg-orb--5" />
      </div>
      <header className="prelogin-topbar">
        <div className="prelogin-logo">Nervana AI</div>
        <nav className="prelogin-nav">
          <a href="#science">Science</a>
          <a href="#sanctuary">Sanctuary</a>
          <a href="#credibility">Credibility</a>
        </nav>
        <div className="prelogin-actions">
          <button className="prelogin-link-btn">Sign In</button>
          <Link href="/auth/signup" className="prelogin-primary-btn">Get Started</Link>
        </div>
      </header>

      <section className="prelogin-hero" id="science">
        <div>
          <p className="prelogin-eyebrow">Digital Sanctuary for Brain Health</p>
          <h1>
            Transforming clinical data into a clear path for
            <span> brain wellness.</span>
          </h1>
          <p className="prelogin-lead">
            Meet Nervana: a calm, evidence-based portal where medical records become actionable
            insights for long-term cognitive vitality.
          </p>
          <div className="prelogin-kpis">
            <article>
              <p>Cognitive Score</p>
              <strong>84%</strong>
            </article>
            <article>
              <p>Restorative Sleep</p>
              <strong>7.4h</strong>
            </article>
            <article>
              <p>Vascular Health</p>
              <strong>118/78</strong>
            </article>
          </div>
        </div>
        <AuthForm mode="login" />
      </section>

      <section className="prelogin-grid" id="sanctuary">
        <article className="prelogin-feature prelogin-feature--wide">
          <h3>Unified Medical Insights</h3>
          <p>Automatically sync and translate complex lab results into plain English, highlighting the markers that matter most for cognitive longevity.</p>
        </article>
        <article className="prelogin-feature prelogin-feature--accent">
          <h3>Privacy by Design</h3>
          <p>Your data is encrypted end-to-end. This sanctuary is yours only.</p>
        </article>
      </section>

      <section className="prelogin-proof" id="credibility">
        <h2>Not just data. Science.</h2>
        <p>Every recommendation is grounded in clinical research and specialist-reviewed rules.</p>
      </section>
    </main>
  );
}
