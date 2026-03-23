"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  { id: 1, text: "What do my recent lab results mean for my brain health?", checked: true },
  { id: 2, text: "Should I adjust my current medications given the new blood pressure readings?", checked: true },
  { id: 3, text: "What lifestyle changes would have the most impact on my cognitive score?", checked: false },
  { id: 4, text: "How often should I schedule follow-up appointments?", checked: false },
  { id: 5, text: "Are there any specialist referrals you'd recommend?", checked: false },
];

const recentMetrics = [
  { label: "Blood Pressure", value: "118/78", status: "normal", note: "Stable this month" },
  { label: "Cognitive Score", value: "84%", status: "good", note: "+3% since last visit" },
  { label: "Sleep Quality", value: "7.4h avg", status: "normal", note: "Down from 7.9h" },
  { label: "LDL Cholesterol", value: "112 mg/dL", status: "watch", note: "Borderline — monitor" },
];

const modelOptions = ["Claude Sonnet", "OpenAI GPT-4o", "OpenAI GPT-4.1 mini"];

export default function DoctorPrepClient() {
  const [checklist, setChecklist] = useState(questions);
  const [note, setNote] = useState("");
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Claude Sonnet");

  function toggleItem(id: number) {
    setChecklist((prev) =>
      prev.map((q) => (q.id === id ? { ...q, checked: !q.checked } : q))
    );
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
          <Link className="nav-item active" href="/doctor-prep"><span className="nav-icon">📄</span> Visit Prep</Link>
          <Link className="nav-item" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item" href="/research"><span className="nav-icon">📚</span> Research</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item" href="/settings"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg></span> Settings</Link>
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
          <nav className="mr-tabs">
            <Link className="mr-tab" href="/dashboard">OVERVIEW</Link>
            <Link className="mr-tab" href="/medical-records">ANALYSIS</Link>
            <Link className="mr-tab" href="/health-pathway">PATHWAY</Link>
            <Link className="mr-tab mr-tab--active" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        <div className="db-body" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Next appointment banner */}
          <div style={{ background: "#1f3a61", borderRadius: 16, padding: "20px 28px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ margin: "0 0 4px", fontSize: 12, opacity: 0.7, letterSpacing: 1 }}>NEXT APPOINTMENT</p>
              <p style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Dr. Aris Thorne — Annual Brain Health Review</p>
              <p style={{ margin: "4px 0 0", opacity: 0.8 }}>April 10, 2026 · 10:00 AM · In-person</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 20px", fontSize: 14, fontWeight: 600 }}>
              19 days away
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {/* Questions checklist */}
            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Questions to Ask</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {checklist.map((q) => (
                  <label key={q.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={q.checked}
                      onChange={() => toggleItem(q.id)}
                      style={{ width: 16, height: 16, marginTop: 2, accentColor: "#38B2AC" }}
                    />
                    <span style={{ fontSize: 14, color: q.checked ? "#6b7280" : "#1f3a61", textDecoration: q.checked ? "line-through" : "none" }}>
                      {q.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Key metrics to share */}
            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Key Metrics to Share</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {recentMetrics.map((m) => (
                  <div key={m.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "#f8fafc", borderRadius: 10, border: "1px solid #e5e7eb" }}>
                    <div>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#1f3a61" }}>{m.label}</p>
                      <p style={{ margin: 0, fontSize: 12, color: "#6b7280" }}>{m.note}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: m.status === "watch" ? "#f59e0b" : m.status === "good" ? "#16a34a" : "#1f3a61" }}>
                        {m.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="card">
            <h3 style={{ margin: "0 0 12px", fontSize: 16, color: "#1f3a61" }}>Pre-appointment Notes</h3>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add any symptoms, concerns, or observations to discuss with your doctor..."
              style={{ width: "100%", minHeight: 100, resize: "vertical", fontSize: 14, color: "#374151", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", fontFamily: "inherit" }}
            />
          </div>

        </div>
      </div>

      {/* AI Agent */}
      <div className="hp-agent">
        {agentOpen ? (
          <div className="hp-agent-panel">
            <div className="hp-agent-header">
              <div>
                <p className="hp-agent-eyebrow">AI Agent</p>
                <strong className="hp-agent-title">Health Copilot</strong>
              </div>
              <button type="button" className="hp-agent-close" onClick={() => setAgentOpen(false)} aria-label="Close AI Agent">×</button>
            </div>
            <label className="hp-agent-field">
              <span>Model</span>
              <select className="hp-agent-select" value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                {modelOptions.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </label>
            <div className="hp-agent-note">Current model: <strong>{selectedModel}</strong></div>
            <textarea className="hp-agent-input" placeholder="Ask the agent to summarize today's priorities..." rows={4} />
            <button type="button" className="hp-agent-send">Send</button>
          </div>
        ) : null}
        <button type="button" className="hp-fab" onClick={() => setAgentOpen((v) => !v)} aria-label="Open AI Agent">
          {agentOpen ? "×" : "+"}
        </button>
      </div>
    </div>
  );
}
