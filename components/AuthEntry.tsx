"use client";

import { useState } from "react";
import AuthForm from "@/components/AuthForm";

export default function AuthEntry() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <main className="entry-shell">
      <section className="entry-card">
        <p className="entry-kicker">Digital Sanctuary for Brain Health</p>
        <h1>Nervana AI</h1>
        <p className="entry-subtitle">Simple daily wellness tracking MVP.</p>

        <div className="entry-actions">
          <button
            type="button"
            className={mode === "login" ? "entry-tab entry-tab--active" : "entry-tab"}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "signup" ? "entry-tab entry-tab--active" : "entry-tab"}
            onClick={() => setMode("signup")}
          >
            Sign up
          </button>
        </div>

        <AuthForm mode={mode} />
      </section>
    </main>
  );
}
