"use client";

import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Props = { mode: "login" | "signup" };

export default function AuthForm({ mode }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    setError("");
    setMessage("");

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (mode === "signup") {
      setMessage("Account created. Check your inbox if email confirmation is enabled, then sign in.");
      router.push("/auth/login");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="auth-shell">
      <section className="auth-brand-panel">
        <p className="auth-eyebrow">Nervana AI</p>
        <h1 className="auth-brand-title">Patient Wellness Landscape</h1>
        <p className="auth-brand-copy">
          在进入控制台前，先让你的健康数据体验从登录页就开始。统一视觉、清晰结构、专业又温暖。
        </p>
        <div className="auth-metric-row">
          <article className="auth-metric-card">
            <p>Overall Health</p>
            <strong>78</strong>
          </article>
          <article className="auth-metric-card auth-metric-card--accent">
            <p>Brain Health</p>
            <strong>82</strong>
          </article>
        </div>
      </section>

      <form onSubmit={onSubmit} className="auth-wrap auth-wrap--enhanced">
        <h2>{mode === "login" ? "欢迎回来" : "创建账号"}</h2>
        <p className="auth-form-subtitle">
          {mode === "login" ? "登录后继续查看你的健康洞察。 " : "创建账号以开启个性化健康追踪。"}
        </p>

        <label>Email</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

        <label className="auth-label--spaced">Password</label>
        <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p className="auth-state auth-state--error">{error}</p>}
        {message && <p className="auth-state auth-state--success">{message}</p>}

        <button type="submit" className="auth-submit-btn">
          {mode === "login" ? "Sign in" : "Create account"}
        </button>
      </form>
    </main>
  );
}
