"use client";

import Link from "next/link";
import { useState } from "react";

function PathwayCircle({ percent }: { percent: number }) {
  const size = 140;
  const r = (size - 14) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="hp-circle">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="#2a4a6b" strokeWidth="10"
        />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="#38B2AC" strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="hp-circle-inner">
        <span className="hp-circle-number">{percent}%</span>
        <span className="hp-circle-label">PATHWAY COMPLETION</span>
      </div>
    </div>
  );
}

type Message = { role: "user" | "assistant"; content: string };

export default function HealthPathwayClient() {
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Claude Sonnet");
  const [messages, setMessages] = useState<Message[]>([]);
  const [agentInput, setAgentInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [agentError, setAgentError] = useState("");

  const modelOptions = ["Claude Sonnet", "OpenAI GPT-4o", "OpenAI GPT-4.1 mini"];

  async function sendMessage() {
    const text = agentInput.trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setAgentInput("");
    setLoading(true);
    setAgentError("");

    try {
      const openaiKey = typeof window !== "undefined" ? localStorage.getItem("nervana-openai-key") ?? "" : "";
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: selectedModel, messages: newMessages, openaiKey }),
      });
      const data = await res.json() as { content?: string; error?: string };
      if (!res.ok || data.error) {
        setAgentError(data.error ?? "Request failed");
      } else {
        setMessages([...newMessages, { role: "assistant", content: data.content ?? "" }]);
      }
    } catch {
      setAgentError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">DIGITAL SANCTUARY</span>
        </div>
        <nav className="sidebar-nav">
          <Link className="nav-item" href="/dashboard">
            <span className="nav-icon">⊞</span> Dashboard
          </Link>
          <Link className="nav-item" href="/medical-records">
            <span className="nav-icon">📋</span> Medical Records
          </Link>
          <Link className="nav-item active" href="/health-pathway">
            <span className="nav-icon"><svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="9" width="3" height="5.5" rx="0.5" opacity="0.5"/><rect x="5.5" y="6" width="3" height="8.5" rx="0.5" opacity="0.75"/><rect x="10.5" y="3" width="3" height="11.5" rx="0.5"/><path d="M2 8.5L7 5.5L12 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/></svg></span> Health Pathway
          </Link>
          <Link className="nav-item" href="/doctor-prep">
            <span className="nav-icon">📄</span> Visit Prep
          </Link>
          <Link className="nav-item" href="/journal">
            <span className="nav-icon">📓</span> Journal
          </Link>
          <Link className="nav-item" href="/research">
            <span className="nav-icon">📚</span> Research
          </Link>
          <Link className="nav-item" href="/profile">
            <span className="nav-icon">👤</span> Profile
          </Link>
          <Link className="nav-item" href="/settings">
            <span className="nav-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg></span> Settings
          </Link>
        </nav>
        <div className="sidebar-doctor">
          <div className="doctor-avatar">AT</div>
          <div>
            <strong>Dr. Aris Thorne</strong>
            <p className="doctor-role">Lead Facilitator</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="hp-content-area">
        {/* Top Bar */}
        <header className="mr-topbar">
          <nav className="mr-tabs">
            <Link className="mr-tab" href="/dashboard">OVERVIEW</Link>
            <Link className="mr-tab" href="/medical-records">ANALYSIS</Link>
            <Link className="mr-tab mr-tab--active" href="/health-pathway">PATHWAY</Link>
            <Link className="mr-tab" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <div className="mr-search">
              <span className="mr-search-icon">🔍</span>
              <input type="text" placeholder="Search insights..." className="mr-search-input" />
            </div>
            <button className="mr-icon-btn">🔔</button>
            <button className="mr-icon-btn">❓</button>
          </div>
        </header>

        {/* Body */}
        <div className="hp-body">
          {/* Main Column */}
          <div className="hp-main-col">
            {/* Hero Section */}
            <div className="hp-hero">
              <div className="hp-hero-text">
                <span className="hp-status-label">CURRENT STATUS: OPTIMIZED GROWTH</span>
                <h1 className="hp-title">
                  Your roadmap to <em>restorative</em> health.
                </h1>
                <p className="hp-description">
                  We&apos;ve analyzed your clinical data and bio-rhythms. This pathway is a dynamic
                  plan tailored to stabilize your core vitals while increasing daily vitality.
                </p>
              </div>
              <div className="hp-hero-circle">
                <PathwayCircle percent={75} />
              </div>
            </div>

            {/* Active Focus Card */}
            <div className="hp-focus-card">
              <div className="hp-focus-header">
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span className="hp-badge-active">ACTIVE FOCUS</span>
                  <span className="hp-week-label">Week 3 of 6</span>
                </div>
                <span className="hp-focus-icon">🍃</span>
              </div>
              <h2 className="hp-focus-title">Sleep Consistency</h2>
              <p className="hp-focus-desc">
                Stabilizing your circadian rhythm is the most significant lever for
                lowering systemic inflammation markers.
              </p>

              {/* Action Items */}
              <div className="hp-actions">
                {/* Item 1 - Done */}
                <div className="hp-action-item hp-action-item--done">
                  <span className="hp-action-check hp-action-check--done">✓</span>
                  <div className="hp-action-text">
                    <strong>Blue light filter active by 8:00 PM</strong>
                    <span>Reduces cortisol spike before rest</span>
                  </div>
                  <span className="hp-action-status hp-action-status--done">DONE</span>
                </div>

                {/* Item 2 - Log Activity */}
                <div className="hp-action-item">
                  <span className="hp-action-check">○</span>
                  <div className="hp-action-text">
                    <strong>Bedtime at 10 PM tonight.</strong>
                    <span>Aiming for 8.5 hours of restorative rest</span>
                  </div>
                  <button className="hp-log-btn">LOG ACTIVITY</button>
                </div>

                {/* Item 3 - Pending */}
                <div className="hp-action-item">
                  <span className="hp-action-check">○</span>
                  <div className="hp-action-text">
                    <strong>Magnesium glycinate (200mg)</strong>
                    <span>Recommended 30 mins before sleep</span>
                  </div>
                  <span className="hp-action-status">PENDING</span>
                </div>
              </div>
            </div>

            {/* Next Strategic Steps */}
            <div className="hp-strategic">
              <h3 className="hp-strategic-title">
                <span style={{ marginRight: "8px" }}>⇢</span> NEXT STRATEGIC STEPS
              </h3>
              <div className="hp-strategic-grid">
                <div className="hp-strategic-item">
                  <div className="hp-strategic-icon">🫀</div>
                  <div>
                    <strong>Cardiovascular Optimization</strong>
                    <p>Begin guided zone-2 cardio training starting Week 5 to support BP reduction goals.</p>
                  </div>
                </div>
                <div className="hp-strategic-item">
                  <div className="hp-strategic-icon">🧪</div>
                  <div>
                    <strong>Metabolic Fine-Tuning</strong>
                    <p>After stabilizing sleep, introduce intermittent fasting protocol to target HbA1c improvement.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="hp-side-col">
            {/* Daily Nudges */}
            <div className="hp-nudges-card">
              <h3 className="hp-nudges-title">Daily Nudges</h3>

              <div className="hp-nudge-item">
                <p className="hp-nudge-text">&ldquo;Did you go for your walk today?&rdquo;</p>
                <div className="hp-nudge-actions">
                  <button className="hp-nudge-btn">YES,<br />COMPLETED</button>
                  <button className="hp-nudge-btn hp-nudge-btn--secondary">REMIND<br />LATER</button>
                </div>
              </div>

              <div className="hp-nudge-item">
                <p className="hp-nudge-text">&ldquo;Hydration check: 1.5L reached?&rdquo;</p>
                <div className="hp-nudge-actions">
                  <button className="hp-nudge-btn">LOG INTAKE</button>
                </div>
              </div>
            </div>

            {/* Long-term Benchmarks */}
            <div className="hp-benchmarks">
              <h4 className="hp-benchmarks-label">LONG-TERM BENCHMARKS</h4>

              <div className="hp-benchmark-item">
                <span className="hp-benchmark-dot hp-benchmark-dot--primary"></span>
                <div>
                  <strong>Stabilize LDL Cholesterol</strong>
                  <p>Target: &lt; 100 mg/dL by Q3</p>
                  <span className="hp-benchmark-status hp-benchmark-status--ontrack">ON TRACK</span>
                </div>
              </div>

              <div className="hp-benchmark-item">
                <span className="hp-benchmark-dot hp-benchmark-dot--dark"></span>
                <div>
                  <strong>HbA1c Reduction</strong>
                  <p>Target: 5.4% (Current: 5.8%)</p>
                  <span className="hp-benchmark-status hp-benchmark-status--monitoring">MONITORING</span>
                </div>
              </div>
            </div>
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
              <button
                type="button"
                className="hp-agent-close"
                onClick={() => setAgentOpen(false)}
                aria-label="Close AI Agent"
              >
                ×
              </button>
            </div>

            <label className="hp-agent-field">
              <span>Model</span>
              <select
                className="hp-agent-select"
                value={selectedModel}
                onChange={(event) => setSelectedModel(event.target.value)}
              >
                {modelOptions.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </label>

            {messages.length > 0 && (
              <div className="hp-agent-messages">
                {messages.map((msg, i) => (
                  <div key={i} className={`hp-agent-msg hp-agent-msg--${msg.role}`}>
                    {msg.content}
                  </div>
                ))}
                {loading && <div className="hp-agent-msg hp-agent-msg--assistant hp-agent-msg--loading">…</div>}
              </div>
            )}

            {agentError && <p className="hp-agent-error">{agentError}</p>}

            <textarea
              className="hp-agent-input"
              placeholder="Ask the agent to summarize today’s priorities..."
              rows={3}
              value={agentInput}
              onChange={(e) => setAgentInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }}
            />
            <button
              type="button"
              className="hp-agent-send"
              onClick={() => void sendMessage()}
              disabled={loading || !agentInput.trim()}
            >
              {loading ? "Sending…" : "Send"}
            </button>
          </div>
        ) : null}

        <button
          type="button"
          className="hp-fab"
          onClick={() => setAgentOpen((current) => !current)}
          aria-label="Open AI Agent"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
