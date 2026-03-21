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
    setError("");
    setMessage("");

    let supabase;
    try {
      supabase = createSupabaseBrowserClient();
    } catch (err) {
      setError("Supabase is not configured. Check environment variables.");
      return;
    }

    let result;
    try {
      result =
        mode === "login"
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({ email, password });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
      return;
    }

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
    <form onSubmit={onSubmit} className="auth-wrap">
      <h2>{mode === "login" ? "Login" : "Sign up"}</h2>
      <label>Email</label>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <label style={{ marginTop: 10, display: "block" }}>Password</label>
      <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}
      <button type="submit" style={{ marginTop: 12 }}>
        {mode === "login" ? "Sign in" : "Create account"}
      </button>
    </form>
  );
}
