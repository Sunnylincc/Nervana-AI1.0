"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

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
          <Link className="nav-item" href="/health-pathway"><span className="nav-icon">✧</span> Health Pathway</Link>
          <Link className="nav-item" href="/doctor-prep"><span className="nav-icon">📄</span> Doctor Prep</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item active" href="/settings"><span className="nav-icon">⚙</span> Settings</Link>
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
    </div>
  );
}
