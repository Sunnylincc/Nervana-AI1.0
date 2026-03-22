"use client";

import { useState } from "react";
import Link from "next/link";
import FloatingChat from "@/components/FloatingChat";

const settingsIconSvg = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/>
    <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
  </svg>
);

const pathwayIconSvg = (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="9" width="3" height="5.5" rx="0.5" opacity="0.5"/>
    <rect x="5.5" y="6" width="3" height="8.5" rx="0.5" opacity="0.75"/>
    <rect x="10.5" y="3" width="3" height="11.5" rx="0.5"/>
    <path d="M2 8.5L7 5.5L12 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
  </svg>
);

const categories = [
  "New feature or tool",
  "Improvement to existing feature",
  "Data or tracking",
  "Clinician experience",
  "Other"
];

export default function SuggestClient() {
  const [category, setCategory] = useState(categories[0]);
  const [suggestion, setSuggestion] = useState("");
  const [sent, setSent] = useState(false);

  function handleSend() {
    if (!suggestion.trim()) return;
    setSent(true);
    setSuggestion("");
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
          <Link className="nav-item" href="/health-pathway"><span className="nav-icon">{pathwayIconSvg}</span> Health Pathway</Link>
          <Link className="nav-item" href="/doctor-prep"><span className="nav-icon">📄</span> Visit Prep</Link>
          <Link className="nav-item" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item" href="/health-dictionary"><span className="nav-icon">📖</span> Health Dictionary</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item" href="/settings"><span className="nav-icon">{settingsIconSvg}</span> Settings</Link>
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
          <nav className="mr-tabs">
            <Link className="mr-tab" href="/dashboard">OVERVIEW</Link>
            <Link className="mr-tab" href="/medical-records">ANALYSIS</Link>
            <Link className="mr-tab" href="/health-pathway">PATHWAY</Link>
            <Link className="mr-tab" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        <div className="db-body" style={{ maxWidth: 640 }}>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ margin: "0 0 6px", fontSize: 26, color: "#1f3a61", fontWeight: 700 }}>Suggest a Feature</h1>
            <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
              We build Nervana AI for patients like you. Every suggestion is read and considered by our team.
            </p>
          </div>

          {sent ? (
            <div className="card" style={{ textAlign: "center", padding: "40px 24px" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <h2 style={{ margin: "0 0 8px", color: "#1f3a61" }}>Thank you!</h2>
              <p style={{ margin: "0 0 20px", color: "#6b7280" }}>Your suggestion has been received. We appreciate you helping us improve.</p>
              <button
                onClick={() => setSent(false)}
                style={{ padding: "8px 20px", background: "#38B2AC", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <div className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                  Category
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 20,
                        border: category === cat ? "none" : "1px solid #e5e7eb",
                        background: category === cat ? "#1f3a61" : "#f8fafc",
                        color: category === cat ? "#fff" : "#374151",
                        fontSize: 13,
                        cursor: "pointer",
                        fontWeight: category === cat ? 600 : 400
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>
                  Your Suggestion
                </label>
                <textarea
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  placeholder="Describe what you'd like to see, or what would make Nervana AI more useful for your health journey..."
                  style={{ width: "100%", minHeight: 140, resize: "vertical", fontSize: 14, color: "#374151", padding: "12px 14px", borderRadius: 10, border: "1px solid #e5e7eb", fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box" }}
                />
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <Link href="/dashboard" style={{ padding: "9px 18px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13, color: "#374151" }}>
                  Cancel
                </Link>
                <button
                  onClick={handleSend}
                  disabled={!suggestion.trim()}
                  style={{ padding: "9px 22px", background: suggestion.trim() ? "#38B2AC" : "#e5e7eb", color: suggestion.trim() ? "#fff" : "#9ca3af", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: suggestion.trim() ? "pointer" : "default" }}
                >
                  Send Suggestion
                </button>
              </div>
            </div>
          )}

          {/* Recent ideas from the community */}
          <div style={{ marginTop: 28 }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 15, color: "#1f3a61" }}>Recent Requests from the Community</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { text: "Weekly email summary of my health metrics", votes: 24, status: "In Review" },
                { text: "Integration with Apple Health / Google Fit", votes: 18, status: "Planned" },
                { text: "Medication refill reminders", votes: 15, status: "In Review" },
                { text: "Ability to share specific journal entries with my clinician", votes: 12, status: "Planned" },
              ].map((item) => (
                <div key={item.text} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#f8fafc", borderRadius: 10, border: "1px solid #e5e7eb" }}>
                  <span style={{ fontSize: 14, color: "#374151" }}>{item.text}</span>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 12, color: "#6b7280" }}>👍 {item.votes}</span>
                    <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 12, background: item.status === "Planned" ? "#dcfce7" : "#fef9c3", color: item.status === "Planned" ? "#15803d" : "#854d0e", fontWeight: 600 }}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <FloatingChat />
    </div>
  );
}
