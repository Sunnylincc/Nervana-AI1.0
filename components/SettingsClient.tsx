"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import FloatingChat from "@/components/FloatingChat";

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
          <Link className="nav-item" href="/health-pathway"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="9" width="3" height="5.5" rx="0.5" opacity="0.5"/><rect x="5.5" y="6" width="3" height="8.5" rx="0.5" opacity="0.75"/><rect x="10.5" y="3" width="3" height="11.5" rx="0.5"/><path d="M2 8.5L7 5.5L12 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/></svg></span> Health Pathway</Link>
          <Link className="nav-item" href="/doctor-prep"><span className="nav-icon">📄</span> Visit Prep</Link>
          <Link className="nav-item" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item" href="/health-dictionary"><span className="nav-icon">📖</span> Health Dictionary</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item active" href="/settings"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg></span> Settings</Link>
        </nav>
        <Link
          href="/suggest"
          style={{ display: "flex", alignItems: "center", gap: 6, margin: "12px 16px 0", padding: "8px 12px", border: "1px dashed #38B2AC", borderRadius: 8, color: "#38B2AC", fontSize: 12 }}
        >
          💡 Suggest a Feature
        </Link>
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
      <FloatingChat />
    </div>
  );
}
