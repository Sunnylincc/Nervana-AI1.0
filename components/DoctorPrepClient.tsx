"use client";

import { useState } from "react";
import Link from "next/link";
import FloatingChat from "@/components/FloatingChat";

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

const references = [
  {
    title: "AHA/ACC Cardiovascular Risk Guidelines (2023)",
    journal: "Journal of the American College of Cardiology",
    summary: "Evidence-based lifestyle and pharmacological interventions for cardiovascular risk reduction. Supports LDL targets <70 mg/dL for high-risk patients and 150+ min/week of aerobic activity.",
    tag: "Cardiology",
    tagColor: "#dc2626",
    url: "https://www.jacc.org",
  },
  {
    title: "Sleep Duration and Neurological Health (2024)",
    journal: "Nature Neuroscience / NIH",
    summary: "Adults should target 7–9 hours of sleep per night. Chronic sleep deprivation is independently associated with increased Alzheimer's risk and accelerated cognitive decline.",
    tag: "Sleep",
    tagColor: "#1A365D",
    url: "https://www.nih.gov",
  },
  {
    title: "MIND Diet and Cognitive Longevity (2023)",
    journal: "New England Journal of Medicine",
    summary: "Adherence to the Mediterranean-DASH Intervention for Neurodegenerative Delay (MIND) diet is associated with slower cognitive decline and reduced dementia risk by up to 53%.",
    tag: "Nutrition",
    tagColor: "#38B2AC",
    url: "https://www.nejm.org",
  },
  {
    title: "Physical Activity and Brain Health — WHO Guidelines (2022)",
    journal: "World Health Organization",
    summary: "≥150 min/week of moderate aerobic activity reduces dementia risk by up to 35%. Resistance training 2×/week provides additional neuroprotection and metabolic benefits.",
    tag: "Exercise",
    tagColor: "#16a34a",
    url: "https://www.who.int",
  },
  {
    title: "Medication Adherence in Chronic Disease Management (2024)",
    journal: "Annals of Internal Medicine",
    summary: "Non-adherence is responsible for ~50% of treatment failures. Digital reminders and patient self-monitoring tools significantly improve adherence rates and clinical outcomes.",
    tag: "Adherence",
    tagColor: "#f59e0b",
    url: "https://www.acpjournals.org",
  },
];

const journalSummary = `Patient reports intermittent fatigue and disrupted sleep over the past week, with one episode of postural dizziness on March 15. Sleep duration has been inconsistent (6.5–7.5h vs target 8h). Positive adherence to medication and dietary protocols noted on March 18. Resting heart rate spike on March 20 (72 vs baseline 58 bpm) warrants attention. Overall mood trending slightly low. Recommend discussing sleep hygiene strategies and reviewing BP medication timing at this visit.`;

type Tab = "prep" | "journal" | "literature";

export default function DoctorPrepClient() {
  const [checklist, setChecklist] = useState(questions);
  const [note, setNote] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("prep");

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
          <Link className="nav-item" href="/health-dictionary"><span className="nav-icon">📖</span> Health Dictionary</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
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

          {/* Secondary tab bar */}
          <div style={{ display: "flex", gap: 0, borderBottom: "2px solid #e5e7eb" }}>
            {(["prep", "journal", "literature"] as Tab[]).map((tab) => {
              const labels: Record<Tab, string> = { prep: "Visit Prep", journal: "Journal Summary", literature: "Literature" };
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: "10px 20px",
                    background: "none",
                    border: "none",
                    borderBottom: activeTab === tab ? "2px solid #1f3a61" : "2px solid transparent",
                    marginBottom: -2,
                    color: activeTab === tab ? "#1f3a61" : "#6b7280",
                    fontWeight: activeTab === tab ? 700 : 400,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  {labels[tab]}
                </button>
              );
            })}
          </div>

          {/* VISIT PREP tab */}
          {activeTab === "prep" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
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

                <div className="card">
                  <h3 style={{ margin: "0 0 16px", fontSize: 16, color: "#1f3a61" }}>Key Metrics to Share</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {recentMetrics.map((m) => (
                      <div key={m.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "#f8fafc", borderRadius: 10, border: "1px solid #e5e7eb" }}>
                        <div>
                          <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#1f3a61" }}>{m.label}</p>
                          <p style={{ margin: 0, fontSize: 12, color: "#6b7280" }}>{m.note}</p>
                        </div>
                        <span style={{ fontSize: 16, fontWeight: 700, color: m.status === "watch" ? "#f59e0b" : m.status === "good" ? "#16a34a" : "#1f3a61" }}>
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 style={{ margin: "0 0 12px", fontSize: 16, color: "#1f3a61" }}>Pre-appointment Notes</h3>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add any symptoms, concerns, or observations to discuss with your doctor..."
                  style={{ width: "100%", minHeight: 100, resize: "vertical", fontSize: 14, color: "#374151", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", fontFamily: "inherit" }}
                />
              </div>
            </>
          )}

          {/* JOURNAL SUMMARY tab */}
          {activeTab === "journal" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "linear-gradient(135deg, #1f3a61 0%, #2a5298 100%)", borderRadius: 14, padding: "20px 24px", color: "#fff" }}>
                <p style={{ margin: "0 0 8px", fontSize: 11, opacity: 0.7, letterSpacing: 1, fontWeight: 600 }}>AI VISIT SUMMARY · GENERATED FROM PATIENT JOURNAL</p>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>{journalSummary}</p>
                <p style={{ margin: "12px 0 0", fontSize: 12, opacity: 0.6 }}>Generated from the last 3 patient journal entries · March 15–20, 2026</p>
              </div>
              <div className="card">
                <h3 style={{ margin: "0 0 14px", fontSize: 15, color: "#1f3a61" }}>Recent Journal Entries</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { date: "March 20", mood: "😔", text: "Felt more fatigued than usual. Woke at 3am. Resting HR 72 bpm vs usual 58. Skipped afternoon walk." },
                    { date: "March 18", mood: "😊", text: "Good energy. Completed 30-min walk. BP 116/74. All medications taken on time." },
                    { date: "March 15", mood: "😐", text: "Dizziness in morning after standing. Passed quickly. Sleep 6.5h — shorter than usual." },
                  ].map((e) => (
                    <div key={e.date} style={{ padding: "12px 16px", background: "#f8fafc", borderRadius: 10, borderLeft: "3px solid #38B2AC" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: "#6b7280", fontWeight: 600 }}>{e.date}, 2026</span>
                        <span>{e.mood}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: 13, color: "#374151" }}>{e.text}</p>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 14 }}>
                  <Link href="/journal" style={{ fontSize: 13, color: "#38B2AC", fontWeight: 600 }}>
                    → View full journal &amp; add new entries
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* LITERATURE tab */}
          {activeTab === "literature" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
                Recent clinical guidelines and research relevant to your health pathway. Tap a reference to learn more.
              </p>
              {references.map((ref) => (
                <a
                  key={ref.title}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <div className="card" style={{ cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <h3 style={{ margin: 0, fontSize: 14, color: "#1f3a61", fontWeight: 700, lineHeight: 1.4 }}>{ref.title}</h3>
                      <span style={{ marginLeft: 12, flexShrink: 0, fontSize: 11, padding: "3px 10px", borderRadius: 12, background: ref.tagColor + "18", color: ref.tagColor, fontWeight: 600 }}>{ref.tag}</span>
                    </div>
                    <p style={{ margin: "0 0 6px", fontSize: 12, color: "#9ca3af", fontStyle: "italic" }}>{ref.journal}</p>
                    <p style={{ margin: 0, fontSize: 13, color: "#4b5563", lineHeight: 1.6 }}>{ref.summary}</p>
                  </div>
                </a>
              ))}
            </div>
          )}

        </div>
      </div>
      <FloatingChat />
    </div>
  );
}
