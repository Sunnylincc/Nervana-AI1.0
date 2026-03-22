"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import FloatingChat from "@/components/FloatingChat";

type JournalEntry = {
  id: number;
  date: string;
  text: string;
  mood: string;
};

const sampleEntries: JournalEntry[] = [
  {
    id: 1,
    date: "March 20, 2026",
    text: "Felt more fatigued than usual today. Woke up at 3am and couldn't get back to sleep. Noticed my resting heart rate was higher this morning — 72 bpm vs my usual 58. Skipped my afternoon walk because of a headache.",
    mood: "😔"
  },
  {
    id: 2,
    date: "March 18, 2026",
    text: "Good energy day. Completed my 30-min walk and stuck to the Mediterranean diet plan. Blood pressure reading was 116/74 — best this month. Remembered to take all medications on time.",
    mood: "😊"
  },
  {
    id: 3,
    date: "March 15, 2026",
    text: "Had some dizziness in the morning after standing up quickly. Passed quickly but felt uneasy. Drank extra water throughout the day. Sleep last night was 6.5h — shorter than usual due to a late work call.",
    mood: "😐"
  }
];

const aiSummary = `Patient reports intermittent fatigue and disrupted sleep over the past week, with one episode of postural dizziness on March 15. Sleep duration has been inconsistent (6.5–7.5h vs target 8h). Positive adherence to medication and dietary protocols noted on March 18. Resting heart rate spike on March 20 (72 vs baseline 58 bpm) warrants attention. Overall mood trending slightly low. Recommend discussing sleep hygiene strategies and reviewing BP medication timing at next visit.`;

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

export default function JournalClient() {
  const [entries, setEntries] = useState<JournalEntry[]>(sampleEntries);
  const [text, setText] = useState("");
  const [mood, setMood] = useState("😊");
  const [showSummary, setShowSummary] = useState(false);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<unknown>(null);

  const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  function handleSave() {
    if (!text.trim()) return;
    const newEntry: JournalEntry = { id: Date.now(), date: today, text: text.trim(), mood };
    setEntries([newEntry, ...entries]);
    setText("");
    setShowSummary(false);
  }

  function handleVoice() {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice dictation is not supported in this browser. Try Chrome or Edge.");
      return;
    }
    if (listening) {
      (recognitionRef.current as { stop: () => void })?.stop();
      setListening(false);
      return;
    }
    const recognition = new (SpeechRecognition as new () => {
      continuous: boolean;
      interimResults: boolean;
      onresult: (e: unknown) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
      stop: () => void;
    })();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onresult = (e: unknown) => {
      const event = e as { results: { [key: number]: { [key: number]: { transcript: string } }; length: number } };
      const transcript = Array.from({ length: event.results.length }, (_, i) =>
        event.results[i][0].transcript
      ).join(" ");
      setText((prev) => prev + (prev ? " " : "") + transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  }

  function handleAISummary() {
    setSummaryLoading(true);
    setShowSummary(false);
    setTimeout(() => {
      setSummaryLoading(false);
      setShowSummary(true);
    }, 1800);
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
          <Link className="nav-item active" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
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

        <div className="db-body" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h1 style={{ margin: "0 0 4px", fontSize: 26, color: "#1f3a61", fontWeight: 700 }}>Health Journal</h1>
              <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
                Track symptoms, thoughts, and daily observations. Your entries help your care team understand your journey.
              </p>
            </div>
            <button
              onClick={handleAISummary}
              style={{ padding: "10px 18px", background: "#1f3a61", color: "#fff", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
            >
              {summaryLoading ? "Summarizing…" : "✨ Generate Visit Summary"}
            </button>
          </div>

          {/* AI Summary */}
          {showSummary && (
            <div style={{ background: "linear-gradient(135deg, #1f3a61 0%, #2a5298 100%)", borderRadius: 14, padding: "20px 24px", color: "#fff" }}>
              <p style={{ margin: "0 0 8px", fontSize: 11, opacity: 0.7, letterSpacing: 1, fontWeight: 600 }}>AI VISIT SUMMARY · FOR DR. ARIS THORNE</p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>{aiSummary}</p>
              <p style={{ margin: "12px 0 0", fontSize: 12, opacity: 0.6 }}>
                Generated from your last 3 journal entries · Review before sharing with your clinician
              </p>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24, alignItems: "start" }}>
            {/* Left: new entry + past entries */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ margin: 0, fontSize: 15, color: "#1f3a61" }}>New Entry — {today}</h3>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "#6b7280" }}>Mood:</span>
                    {["😊", "😐", "😔", "😤", "😴"].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMood(m)}
                        style={{ fontSize: 18, background: "none", border: mood === m ? "2px solid #38B2AC" : "2px solid transparent", borderRadius: 6, cursor: "pointer", padding: 2 }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="How are you feeling today? Note any symptoms, energy levels, sleep quality, or anything you'd like to discuss with your care team..."
                  style={{ width: "100%", minHeight: 130, resize: "vertical", fontSize: 14, color: "#374151", padding: "12px 14px", borderRadius: 10, border: "1px solid #e5e7eb", fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box" }}
                />
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={handleVoice}
                    style={{ padding: "8px 16px", background: listening ? "#dc2626" : "#f8fafc", color: listening ? "#fff" : "#374151", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
                  >
                    🎙️ {listening ? "Stop Recording" : "Voice Dictation"}
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={!text.trim()}
                    style={{ padding: "8px 20px", background: text.trim() ? "#38B2AC" : "#e5e7eb", color: text.trim() ? "#fff" : "#9ca3af", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: text.trim() ? "pointer" : "default" }}
                  >
                    Save Entry
                  </button>
                </div>
              </div>

              {/* Past entries */}
              <h3 style={{ margin: "4px 0 0", fontSize: 14, color: "#1f3a61", fontWeight: 600 }}>Past Entries</h3>
              {entries.map((entry) => (
                <div key={entry.id} className="card" style={{ borderLeft: "3px solid #38B2AC" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, color: "#6b7280", fontWeight: 600 }}>{entry.date}</span>
                    <span style={{ fontSize: 18 }}>{entry.mood}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{entry.text}</p>
                </div>
              ))}
            </div>

            {/* Right: tips */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="card" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, color: "#15803d" }}>Why Journal?</p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#374151", lineHeight: 1.9 }}>
                  <li>Captures symptoms you might forget</li>
                  <li>Helps your clinician spot patterns</li>
                  <li>Daily reflection supports mental health</li>
                  <li>Creates a timeline of your progress</li>
                </ul>
              </div>
              <div className="card">
                <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, color: "#1f3a61" }}>Journaling Prompts</p>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#6b7280", lineHeight: 1.9 }}>
                  <li>How did you sleep last night?</li>
                  <li>Any new or unusual symptoms?</li>
                  <li>How was your energy level?</li>
                  <li>Did you take all your medications?</li>
                  <li>Anything stressful or uplifting today?</li>
                </ul>
              </div>
              <div className="card" style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>
                <p style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 700, color: "#1d4ed8" }}>🎙️ Voice Dictation</p>
                <p style={{ margin: 0, fontSize: 13, color: "#374151" }}>
                  Tap <strong>Voice Dictation</strong> to speak your entry hands-free. Works in Chrome and Edge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FloatingChat />
    </div>
  );
}
