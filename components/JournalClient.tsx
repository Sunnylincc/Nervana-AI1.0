"use client";

import { useState } from "react";
import Link from "next/link";
import AIAgent from "./AIAgent";

type JournalEntry = {
  id: number;
  date: string;
  text: string;
  mood: string;
};

const sampleEntries: JournalEntry[] = [
  {
    id: 3,
    date: "March 21, 2026",
    text: "Felt more energized today after adjusting my sleep schedule. Went to bed at 10 PM and woke naturally at 6:30 AM. Noticed less brain fog during morning meetings. Took my medications on time. Light tingling in left hand around 3 PM but resolved quickly.",
    mood: "Good",
  },
  {
    id: 2,
    date: "March 20, 2026",
    text: "Tough day — fatigue hit hard around 2 PM. Skipped my afternoon walk because of the heat. Need to find indoor exercise alternatives. Appetite was low but made sure to eat balanced meals. Spoke with my sister about upcoming neurology appointment.",
    mood: "Fair",
  },
  {
    id: 1,
    date: "March 19, 2026",
    text: "Great day overall. Completed 30-minute walk in the morning. Blood pressure felt stable. Tried the new breathing exercise Dr. Thorne recommended — felt calming. Journaling at night is becoming a helpful routine.",
    mood: "Great",
  },
];

export default function JournalClient() {
  const [entries, setEntries] = useState<JournalEntry[]>(sampleEntries);
  const [newEntry, setNewEntry] = useState("");
  const [selectedMood, setSelectedMood] = useState("Good");
  const [isRecording, setIsRecording] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const moods = ["Great", "Good", "Fair", "Difficult"];

  function handleSave() {
    if (!newEntry.trim()) return;
    const entry: JournalEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      text: newEntry,
      mood: selectedMood,
    };
    setEntries([entry, ...entries]);
    setNewEntry("");
    setSelectedMood("Good");
  }

  function toggleVoiceDictation() {
    if (isRecording) {
      setIsRecording(false);
      return;
    }
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = (window as unknown as Record<string, unknown>).SpeechRecognition || (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
      const recognition = new (SpeechRecognition as new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        onresult: (event: { results: { transcript: string }[][] }) => void;
        onend: () => void;
        onerror: () => void;
        start: () => void;
      })();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";
      recognition.onresult = (event: { results: { transcript: string }[][] }) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setNewEntry((prev) => prev + transcript);
      };
      recognition.onend = () => setIsRecording(false);
      recognition.onerror = () => setIsRecording(false);
      recognition.start();
      setIsRecording(true);
    } else {
      alert("Voice dictation is not supported in this browser. Please try Chrome or Edge.");
    }
  }

  const moodColor = (mood: string) => {
    switch (mood) {
      case "Great": return "#16a34a";
      case "Good": return "#38B2AC";
      case "Fair": return "#f59e0b";
      case "Difficult": return "#dc2626";
      default: return "#6b7280";
    }
  };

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
          <Link className="nav-item active" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item" href="/research"><span className="nav-icon">📚</span> Research</Link>
          <Link className="nav-item" href="/dictionary"><span className="nav-icon">📖</span> Dictionary</Link>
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
            <Link className="mr-tab" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        <div className="db-body" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Page Header */}
          <div>
            <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: "#1f3a61" }}>Health Journal</h1>
            <p style={{ margin: 0, fontSize: 15, color: "#4b5563", lineHeight: 1.6 }}>
              Track your daily thoughts, symptoms, and observations. Your journal entries help Nervana AI provide better insights
              and can be summarized for your clinician visits.
            </p>
          </div>

          {/* New Entry */}
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h3 style={{ margin: 0, fontSize: 16, color: "#1f3a61" }}>New Entry</h3>
              <span style={{ fontSize: 13, color: "#6b7280" }}>
                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </span>
            </div>

            {/* Mood selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: "#1f3a61", fontWeight: 600, lineHeight: "36px" }}>Mood:</span>
              {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMood(m)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    border: selectedMood === m ? `2px solid ${moodColor(m)}` : "1px solid #e5e7eb",
                    background: selectedMood === m ? `${moodColor(m)}15` : "#f8fafc",
                    color: moodColor(m),
                    cursor: "pointer",
                  }}
                >
                  {m}
                </button>
              ))}
            </div>

            <textarea
              value={newEntry}
              onChange={(e) => setNewEntry(e.target.value)}
              placeholder="How are you feeling today? Note any symptoms, medication effects, mood changes, exercise, sleep quality, or anything else on your mind..."
              style={{
                width: "100%", minHeight: 120, resize: "vertical", fontSize: 14, color: "#374151",
                padding: "12px 14px", borderRadius: 10, border: "1px solid #e5e7eb", fontFamily: "inherit", lineHeight: 1.6,
              }}
            />

            <div style={{ display: "flex", gap: 10, marginTop: 12, alignItems: "center" }}>
              <button
                onClick={handleSave}
                style={{ background: "#1A365D", color: "#fff", padding: "10px 24px", borderRadius: 10, fontWeight: 600, fontSize: 13 }}
              >
                Save Entry
              </button>
              <button
                onClick={toggleVoiceDictation}
                style={{
                  background: isRecording ? "#dc2626" : "#f8fafc",
                  color: isRecording ? "#fff" : "#1f3a61",
                  padding: "10px 16px",
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: 13,
                  border: isRecording ? "none" : "1px solid #e5e7eb",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {isRecording ? "⏹ Stop Recording" : "🎙 Voice Dictation"}
              </button>
              {isRecording && (
                <span style={{ fontSize: 12, color: "#dc2626", fontWeight: 600 }}>Recording...</span>
              )}
            </div>
          </div>

          {/* AI Summary for Clinician */}
          <div className="card" style={{ background: "#f0f9ff", borderColor: "#bae6fd" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: showSummary ? 12 : 0 }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 16, color: "#1f3a61" }}>AI Summary for Clinician</h3>
                <p style={{ margin: 0, fontSize: 13, color: "#4b5563" }}>
                  Nervana AI can summarize your recent journal entries for your next visit with Dr. Thorne.
                </p>
              </div>
              <button
                onClick={() => setShowSummary(!showSummary)}
                style={{ background: "#1A365D", color: "#fff", padding: "10px 18px", borderRadius: 10, fontWeight: 600, fontSize: 13, whiteSpace: "nowrap" }}
              >
                {showSummary ? "Hide Summary" : "Generate Summary"}
              </button>
            </div>
            {showSummary && (
              <div style={{ background: "#fff", borderRadius: 10, padding: 16, border: "1px solid #e0f2fe", marginTop: 8 }}>
                <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600, color: "#1f3a61" }}>Summary (Last 7 Days):</p>
                <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: "#374151", lineHeight: 1.8 }}>
                  <li>Patient reports improved energy with adjusted sleep schedule (10 PM bedtime).</li>
                  <li>Intermittent fatigue in afternoons, particularly on warmer days.</li>
                  <li>Transient tingling in left hand noted on March 21 — resolved spontaneously.</li>
                  <li>Medication adherence consistent. Appetite occasionally low but maintaining balanced diet.</li>
                  <li>Positive response to breathing exercises. Regular morning walks (30 min).</li>
                  <li>Overall mood: trending positive with occasional difficult days.</li>
                </ul>
              </div>
            )}
          </div>

          {/* Past Entries */}
          <div>
            <h3 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 700, color: "#1f3a61" }}>Recent Entries</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {entries.map((entry) => (
                <div key={entry.id} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#1f3a61" }}>{entry.date}</span>
                    <span style={{
                      fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 6,
                      background: `${moodColor(entry.mood)}15`, color: moodColor(entry.mood),
                    }}>
                      {entry.mood}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.7 }}>{entry.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <AIAgent />
    </div>
  );
}
