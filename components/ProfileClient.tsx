"use client";

import { useState } from "react";
import Link from "next/link";
import FloatingChat from "@/components/FloatingChat";

export default function ProfileClient() {
  const [name, setName] = useState("Alex Chen");
  const [dob, setDob] = useState("1985-03-14");
  const [phone, setPhone] = useState("+1 (555) 012-3456");
  const [goal, setGoal] = useState("Optimise long-term cognitive health and reduce cardiovascular risk.");
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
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
          <Link className="nav-item active" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item" href="/settings"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg></span> Settings</Link>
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
            <h2 style={{ margin: 0, fontSize: 20, color: "#1f3a61" }}>Profile</h2>
            <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Manage your personal information</p>
          </div>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        <div className="db-body" style={{ maxWidth: 640 }}>

          {/* Avatar section */}
          <div className="card" style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 0 }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#1f3a61", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700, flexShrink: 0 }}>
              AC
            </div>
            <div>
              <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: 18, color: "#1f3a61" }}>{name}</p>
              <p style={{ margin: "0 0 10px", color: "#6b7280", fontSize: 13 }}>Patient · Nervana AI Member</p>
              <button style={{ background: "#f1f5f9", color: "#1f3a61", fontSize: 13, padding: "6px 14px" }}>
                Change Photo
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSave} className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <h3 style={{ margin: "0 0 4px", fontSize: 16, color: "#1f3a61" }}>Personal Information</h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, color: "#374151", marginBottom: 6 }}>Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, color: "#374151", marginBottom: 6 }}>Date of Birth</label>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} style={{ width: "100%" }} />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, color: "#374151", marginBottom: 6 }}>Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%" }} />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, color: "#374151", marginBottom: 6 }}>Primary Health Goal</label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                style={{ width: "100%", minHeight: 80, resize: "vertical", fontFamily: "inherit", fontSize: 14, padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb" }}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button type="submit" style={{ background: "#1f3a61", color: "#fff", padding: "10px 24px", borderRadius: 10 }}>
                Save Changes
              </button>
              {saved && <span style={{ color: "#16a34a", fontSize: 14 }}>✓ Saved successfully</span>}
            </div>
          </form>

          {/* Care team */}
          <div className="card">
            <h3 style={{ margin: "0 0 14px", fontSize: 16, color: "#1f3a61" }}>Care Team</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", background: "#f8fafc", borderRadius: 12, border: "1px solid #e5e7eb" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#38B2AC", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>AT</div>
              <div>
                <p style={{ margin: 0, fontWeight: 600, color: "#1f3a61" }}>Dr. Aris Thorne</p>
                <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Lead Facilitator · Brain Health Specialist</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      <FloatingChat />
    </div>
  );
}
