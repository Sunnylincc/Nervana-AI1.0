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
    <form onSubmit={onSubmit} className="auth-panel">
      <h2>{mode === "login" ? "Sign in to Nervana" : "Create your sanctuary"}</h2>
      <p className="auth-form-subtitle">
        {mode === "login" ? "Continue to your brain-health dashboard." : "Start your personalized health journey."}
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
  );
}
