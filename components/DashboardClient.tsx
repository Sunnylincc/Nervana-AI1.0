"use client";

import { useState } from "react";
import Link from "next/link";

type MetricCard = {
  icon: string;
  iconBg: string;
  label: string;
  score: number;
  bars: number[];
  barColors: string[];
  bottomLabel: string;
  trend: string;
  trendColor: string;
};

const metrics: MetricCard[] = [
  {
    icon: "🌙",
    iconBg: "#1A365D",
    label: "SLEEP SCORE",
    score: 72,
    bars: [40, 60, 55, 70, 50, 65, 55],
    barColors: ["#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D"],
    bottomLabel: "Sleep",
    trend: "-4% vs last week",
    trendColor: "#f59e0b"
  },
  {
    icon: "⚡",
    iconBg: "#38B2AC",
    label: "EXERCISE SCORE",
    score: 65,
    bars: [30, 45, 35, 50, 60, 70, 65],
    barColors: ["#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC"],
    bottomLabel: "Exercise",
    trend: "+12% vs last week",
    trendColor: "#16a34a"
  },
  {
    icon: "💳",
    iconBg: "#dc2626",
    label: "CARDIO SCORE",
    score: 85,
    bars: [60, 55, 65, 70, 60, 75, 80, 70, 65, 45, 30],
    barColors: [
      "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D",
      "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#fca5a5", "#fca5a5"
    ],
    bottomLabel: "Cardiometabolic",
    trend: "Stable",
    trendColor: "#6b7280"
  },
  {
    icon: "🧠",
    iconBg: "#1A365D",
    label: "MOOD SCORE",
    score: 60,
    bars: [50, 55, 60, 65, 55, 50, 45],
    barColors: ["#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D"],
    bottomLabel: "Stress/Mood",
    trend: "Declining",
    trendColor: "#dc2626"
  },
  {
    icon: "🍎",
    iconBg: "#38B2AC",
    label: "NUTRITION SCORE",
    score: 75,
    bars: [40, 50, 45, 60, 70, 55, 65],
    barColors: ["#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC", "#38B2AC"],
    bottomLabel: "Nutrition",
    trend: "+2% vs last week",
    trendColor: "#16a34a"
  },
  {
    icon: "🔗",
    iconBg: "#1A365D",
    label: "ADHERENCE",
    score: 90,
    bars: [80, 85, 75, 90, 80, 85, 90, 85, 80, 90, 85],
    barColors: [
      "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D",
      "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D", "#1A365D"
    ],
    bottomLabel: "Medication",
    trend: "Perfect Adherence",
    trendColor: "#16a34a"
  }
];

function MiniBarChart({ bars, barColors }: { bars: number[]; barColors: string[] }) {
  const max = Math.max(...bars);
  return (
    <div className="db-mini-bars">
      {bars.map((val, i) => (
        <div
          key={i}
          className="db-mini-bar"
          style={{
            height: `${(val / max) * 48}px`,
            background: barColors[i] || "#1A365D"
          }}
        />
      ))}
    </div>
  );
}

function CircleScore({
  score,
  label,
  color,
  size = 120
}: {
  score: number;
  label: string;
  color: string;
  size?: number;
}) {
  const r = (size - 12) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="db-circle-score">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="8"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="db-circle-inner">
        <span className="db-circle-number">{score}</span>
        <span className="db-circle-label">{label}</span>
      </div>
    </div>
  );
}

const modelOptions = ["Claude Sonnet", "OpenAI GPT-4o", "OpenAI GPT-4.1 mini"];

export default function DashboardClient() {
  const [agentOpen, setAgentOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Claude Sonnet");

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">Digital Sanctuary</span>
        </div>
        <nav className="sidebar-nav">
          <Link className="nav-item active" href="/dashboard">
            <span className="nav-icon">⊞</span> Dashboard
          </Link>
          <Link className="nav-item" href="/medical-records">
            <span className="nav-icon">📋</span> Medical Records
          </Link>
          <Link className="nav-item" href="/health-pathway">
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
      <div className="db-content-area">
        {/* Top Bar */}
        <header className="mr-topbar">
          <nav className="mr-tabs">
            <Link className="mr-tab mr-tab--active" href="/dashboard">OVERVIEW</Link>
            <Link className="mr-tab" href="/medical-records">ANALYSIS</Link>
            <Link className="mr-tab" href="/health-pathway">PATHWAY</Link>
            <Link className="mr-tab" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <div className="mr-search">
              <span className="mr-search-icon">🔍</span>
              <input type="text" placeholder="Search patient data..." className="mr-search-input" />
            </div>
            <button className="mr-icon-btn">🔔</button>
            <button className="mr-icon-btn">❓</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        {/* Body */}
        <div className="db-body">
          {/* Hero section */}
          <div className="db-hero">
            <div className="db-hero-text">
              <h1 className="db-title">Patient Wellness<br />Landscape</h1>
              <p className="db-subtitle">
                Your holistic health architecture is evolving. Current analysis suggests a strong
                neurological resilience with opportunities in restorative rest.
              </p>
            </div>
            <div className="db-hero-scores">
              <CircleScore score={78} label="OVERALL HEALTH" color="#38B2AC" size={130} />
              <CircleScore score={82} label="BRAIN HEALTH" color="#16a34a" size={130} />
            </div>
          </div>

          {/* Metric cards grid */}
          <div className="db-metrics-grid">
            {metrics.map((m) => (
              <div key={m.label} className="db-metric-card">
                <div className="db-metric-header">
                  <div className="db-metric-icon" style={{ background: m.iconBg }}>
                    {m.icon}
                  </div>
                  <div className="db-metric-score-area">
                    <span className="db-metric-score">{m.score}</span>
                    <span className="db-metric-label">{m.label}</span>
                  </div>
                </div>
                <MiniBarChart bars={m.bars} barColors={m.barColors} />
                <div className="db-metric-footer">
                  <span className="db-metric-bottom-label">{m.bottomLabel}</span>
                  <span className="db-metric-trend" style={{ color: m.trendColor }}>
                    {m.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Top Priorities This Week */}
          <div className="db-priorities">
            <h2 className="db-priorities-title">Top Priorities This Week</h2>
            <div className="db-priorities-grid">
              <div className="db-priority-card">
                <div className="db-priority-icon">🌙</div>
                <div>
                  <strong>Improve sleep consistency</strong>
                  <p>Your sleep score dropped 4% this week. Aim for a consistent bedtime and wake time, and limit screen exposure 1 hour before bed.</p>
                </div>
              </div>
              <div className="db-priority-card">
                <div className="db-priority-icon">💊</div>
                <div>
                  <strong>Review medication timing</strong>
                  <p>Optimizing when you take your medications can improve their effectiveness. Consider aligning Lisinopril with your morning routine.</p>
                </div>
              </div>
              <div className="db-priority-card">
                <div className="db-priority-icon">🏃</div>
                <div>
                  <strong>Increase aerobic activity</strong>
                  <p>Your exercise score is trending up. Add 15 minutes of brisk walking or zone-2 cardio to maintain momentum and support BP reduction.</p>
                </div>
              </div>
              <div className="db-priority-card">
                <div className="db-priority-icon">💓</div>
                <div>
                  <strong>Review blood pressure</strong>
                  <p>Your systolic readings are trending slightly high. Schedule a follow-up with Dr. Thorne to discuss your current management plan.</p>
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
