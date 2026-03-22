"use client";

import { useState } from "react";
import Link from "next/link";

type Tab = "overview" | "analysis" | "pathway" | "doctor-tool";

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
    icon: "🍴",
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

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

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
            <span className="nav-icon">✧</span> Health Pathway
          </Link>
          <Link className="nav-item" href="/doctor-prep">
            <span className="nav-icon">📄</span> Doctor Prep
          </Link>
          <Link className="nav-item" href="/profile">
            <span className="nav-icon">👤</span> Profile
          </Link>
          <Link className="nav-item" href="/settings">
            <span className="nav-icon">⚙</span> Settings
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
            {(["overview", "analysis", "pathway", "doctor-tool"] as Tab[]).map((tab) => (
              <button
                key={tab}
                className={`mr-tab ${activeTab === tab ? "mr-tab--active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "doctor-tool" ? "DOCTOR TOOL" : tab.toUpperCase()}
              </button>
            ))}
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

          {/* Top Priorities */}
          <div className="db-priorities">
            <h2 className="db-priorities-title">Top Priorities</h2>
            <div className="db-priorities-grid">
              <div className="db-priority-card">
                <div className="db-priority-icon">🌙</div>
                <div>
                  <strong>Improve sleep duration</strong>
                  <p>Your sleep score dropped 4% this week. Consider adjusting your evening routine and limiting screen time before bed.</p>
                </div>
              </div>
              <div className="db-priority-card">
                <div className="db-priority-icon">💓</div>
                <div>
                  <strong>Review blood pressure</strong>
                  <p>Your systolic readings are trending slightly high. Schedule a follow-up with Dr. Thorne to review your current medication.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
