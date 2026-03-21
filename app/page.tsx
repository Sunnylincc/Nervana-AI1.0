import Link from "next/link";

export default function Home() {
  return (
    <div className="auth-wrap">
      <h1>Nervana AI</h1>
      <p>Simple daily wellness tracking MVP.</p>
      <div style={{ display: "flex", gap: 12 }}>
        <Link href="/auth/login"><button>Login</button></Link>
        <Link href="/auth/signup"><button>Sign up</button></Link>
      </div>
    </div>
  );
}
