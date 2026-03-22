"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import AIAgent from "./AIAgent";

const FONT_SIZES = [
  { label: "Small", value: "14px" },
  { label: "Medium", value: "16px" },
  { label: "Large", value: "18px" },
  { label: "Extra Large", value: "20px" },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      onClick={onChange}
      style={{
        width: 44, height: 24, borderRadius: 12, border: "none",
        background: checked ? "#38B2AC" : "#d1d5db",
        position: "relative", cursor: "pointer", transition: "background 0.2s", flexShrink: 0,
      }}
    >
      <span style={{
        position: "absolute", top: 3, left: checked ? 23 : 3,
        width: 18, height: 18, borderRadius: "50%", background: "#fff",
        transition: "left 0.2s",
      }} />
    </button>
  );
}

export default function SettingsClient() {
  const router = useRouter();
  const [notifications, setNotifications] = useState({ email: true, weekly: true, reminders: false });
  const [privacy, setPrivacy] = useState({ shareAnonymous: false, researchMode: false });
  const [signing, setSigning] = useState(false);
  const [fontSize, setFontSize] = useState("16px");
  const [suggestion, setSuggestion] = useState("");
  const [suggestionSent, setSuggestionSent] = useState(false);
  const [storedSuggestions, setStoredSuggestions] = useState<{ text: string; date: string }[]>([]);

  useEffect(() => {
    const savedFont = localStorage.getItem("nervana-font-size");
    if (savedFont) {
      setFontSize(savedFont);
      document.documentElement.style.fontSize = savedFont;
    }
    const savedSuggestions = localStorage.getItem("nervana-suggestions");
    if (savedSuggestions) {
      setStoredSuggestions(JSON.parse(savedSuggestions));
    }
  }, []);

  function handleFontSize(size: string) {
    setFontSize(size);
    document.documentElement.style.fontSize = size;
    localStorage.setItem("nervana-font-size", size);
  }

  function handleSuggestionSubmit() {
    if (!suggestion.trim()) return;
    const newEntry = {
      text: suggestion.trim(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    const updated = [newEntry, ...storedSuggestions];
    setStoredSuggestions(updated);
    localStorage.setItem("nervana-suggestions", JSON.stringify(updated));
    setSuggestionSent(true);
    setSuggestion("");
    setTimeout(() => setSuggestionSent(false), 3000);
  }

  async function handleSignOut() {
    setSigning(true);
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">Digital Sanctuary</span>
        </div>
        <nav className="sidebar-nav">
          <Link className="nav-item" href="/dashboard"><span className="nav-icon">⊞</span> Dashboard</Link>
          <Link className="nav-item" href="/medical-records"><span className="nav-icon">📋</span> Medical Records</Link>
          <Link className="nav-item" href="/health-pathway"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="9" width="3" height="5.5" rx="0.5" opacity="0.5"/><rect x="5.5" y="6" width="3" height="8.5" rx="0.5" opacity="0.75"/><rect x="10.5" y="3" width="3" height="11.5" rx="0.5"/><path d="M2 8.5L7 5.5L12 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/></svg></span> Health Pathway</Link>
          <Link className="nav-item" href="/doctor-prep"><span className="nav-icon">📄</span> Visit Prep</Link>
          <Link className="nav-item" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item" href="/research"><span className="nav-icon">📚</span> Research</Link>
          <Link className="nav-item" href="/dictionary"><span className="nav-icon">📖</span> Dictionary</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item active" href="/settings"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg></span> Settings</Link>
        </nav>
        <div className="sidebar-doctor">
          <div className="doctor-avatar">AT</div>
          <div>
            <strong>Dr. Aris Thorne</strong>
            <p className="doctor-role">Lead Facilitator</p>
          </div>
        </div>
      </aside>

      <div className="mr-content-area">
        <header className="mr-topbar">
          <div style={{ padding: "0 4px" }}>
            <h2 style={{ margin: 0, fontSize: 20, color: "#1f3a61" }}>Settings</h2>
            <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Manage your account and preferences</p>
          </div>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        <div className="db-body" style={{ maxWidth: 600, display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Accessibility */}
          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Accessibility</h3>
            <div>
              <p style={{ margin: "0 0 8px", fontWeight: 600, fontSize: 14, color: "#1f3a61" }}>Font Size</p>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "#6b7280" }}>Adjust text size for easier reading across the application</p>
              <div style={{ display: "flex", gap: 8 }}>
                {FONT_SIZES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => handleFontSize(s.value)}
                    style={{
                      flex: 1,
                      padding: "10px 12px",
                      borderRadius: 10,
                      fontSize: 13,
                      fontWeight: 600,
                      border: fontSize === s.value ? "2px solid #38B2AC" : "1px solid #e5e7eb",
                      background: fontSize === s.value ? "#f0fdfa" : "#f8fafc",
                      color: fontSize === s.value ? "#0d9488" : "#1f3a61",
                      cursor: "pointer",
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p style={{ margin: "8px 0 0", fontSize: 12, color: "#6b7280" }}>
                Preview: <span style={{ fontSize }}>The quick brown fox jumps over the lazy dog.</span>
              </p>
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Notifications</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { key: "email", label: "Email summaries", desc: "Weekly health summary delivered to your inbox" },
                { key: "weekly", label: "Weekly report", desc: "Receive a detailed weekly progress report" },
                { key: "reminders", label: "Appointment reminders", desc: "Reminders 24h before scheduled appointments" },
              ].map(({ key, label, desc }) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: "#1f3a61" }}>{label}</p>
                    <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>{desc}</p>
                  </div>
                  <Toggle
                    checked={notifications[key as keyof typeof notifications]}
                    onChange={() => setNotifications((n) => ({ ...n, [key]: !n[key as keyof typeof notifications] }))}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Privacy */}
          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Privacy</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { key: "shareAnonymous", label: "Anonymous data sharing", desc: "Help improve Nervana AI with anonymised usage data" },
                { key: "researchMode", label: "Research participation", desc: "Opt into approved brain health research programs" },
              ].map(({ key, label, desc }) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: "#1f3a61" }}>{label}</p>
                    <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>{desc}</p>
                  </div>
                  <Toggle
                    checked={privacy[key as keyof typeof privacy]}
                    onChange={() => setPrivacy((p) => ({ ...p, [key]: !p[key as keyof typeof privacy] }))}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Suggest a Feature */}
          <div className="card">
            <h3 style={{ margin: "0 0 4px", fontSize: 16, color: "#1f3a61" }}>Suggest a Feature</h3>
            <p style={{ margin: "0 0 12px", fontSize: 13, color: "#6b7280" }}>Have an idea to improve your health journey? Let us know what you&apos;d like to see.</p>
            <textarea
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              placeholder="Describe a feature, tracking option, or improvement you'd like..."
              style={{ width: "100%", minHeight: 80, resize: "vertical", fontSize: 14, color: "#374151", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", fontFamily: "inherit" }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
              <button
                onClick={handleSuggestionSubmit}
                style={{ background: "#38B2AC", color: "#fff", padding: "10px 20px", borderRadius: 10, fontWeight: 600, fontSize: 13 }}
              >
                Submit Suggestion
              </button>
              {suggestionSent && (
                <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 600 }}>✓ Thank you! Your suggestion has been saved.</span>
              )}
            </div>
            {storedSuggestions.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 600, color: "#1f3a61" }}>Your past suggestions:</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {storedSuggestions.map((s, i) => (
                    <div key={i} style={{ background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: 8, padding: "10px 12px" }}>
                      <p style={{ margin: "0 0 4px", fontSize: 14, color: "#374151" }}>{s.text}</p>
                      <span style={{ fontSize: 11, color: "#9ca3af" }}>{s.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Account */}
          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Account</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                style={{ background: "#f1f5f9", color: "#1f3a61", textAlign: "left", padding: "12px 16px", borderRadius: 10 }}
                onClick={() => router.push("/profile")}
              >
                Edit Profile →
              </button>
              <button
                onClick={handleSignOut}
                disabled={signing}
                style={{ background: signing ? "#f1f5f9" : "#fef2f2", color: "#dc2626", textAlign: "left", padding: "12px 16px", borderRadius: 10 }}
              >
                {signing ? "Signing out…" : "Sign Out →"}
              </button>
            </div>
          </div>

        </div>
      </div>
      <AIAgent />
    </div>
  );
}
