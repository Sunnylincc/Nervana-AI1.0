"use client";

import { FormEvent, useMemo, useState } from "react";
import { calculateScore, getRecommendations } from "@/lib/score";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type DailyLog = {
  id: string;
  created_at: string;
  date: string;
  water_intake_liters: number;
  sleep_hours: number;
  exercise_minutes: number;
  diet_notes: string;
};

type Props = {
  initialLogs: DailyLog[];
  userEmail?: string;
};

/* ===== Helper: Circular Gauge SVG ===== */
function Gauge({
  value,
  label,
  size = 120,
  strokeWidth = 10,
  color,
}: {
  value: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  color: string;
}) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className={`gauge ${size < 110 ? "small" : ""}`}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s ease" }}
        />
      </svg>
      <div className="gauge-label-wrap">
        <span className="gauge-value">{value}</span>
        <span className="gauge-label">{label}</span>
      </div>
    </div>
  );
}

/* ===== Helper: Mini Bar Chart ===== */
function MiniBars({ bars }: { bars: { h: number; type?: string }[] }) {
  return (
    <div className="mini-bars">
      {bars.map((b, i) => (
        <div
          key={i}
          className={`mini-bar ${b.type || ""}`}
          style={{ height: `${b.h}%` }}
        />
      ))}
    </div>
  );
}

/* ===== Score Card Data ===== */
const scoreCards = [
  {
    key: "sleep",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    score: 72,
    scoreLabel: "SLEEP SCORE",
    name: "Sleep",
    trend: "-4% vs last week",
    trendType: "negative" as const,
    bars: [
      { h: 40 }, { h: 55 }, { h: 30 }, { h: 60, type: "highlight" },
      { h: 45 }, { h: 70, type: "active" }, { h: 50, type: "active" },
    ],
  },
  {
    key: "exercise",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21l3-9 4 2V7l3 5h4" />
      </svg>
    ),
    score: 65,
    scoreLabel: "EXERCISE SCORE",
    name: "Exercise",
    trend: "+12% vs last week",
    trendType: "positive" as const,
    bars: [
      { h: 30 }, { h: 35 }, { h: 50, type: "active" }, { h: 40 },
      { h: 65, type: "active" }, { h: 55, type: "active" }, { h: 70, type: "active" },
    ],
  },
  {
    key: "cardio",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    score: 85,
    scoreLabel: "CARDIO SCORE",
    name: "Cardiometabolic",
    trend: "Stable",
    trendType: "neutral" as const,
    bars: [
      { h: 50 }, { h: 55 }, { h: 45 }, { h: 60, type: "active" },
      { h: 70, type: "active" }, { h: 80, type: "warning" }, { h: 75, type: "warning" },
    ],
  },
  {
    key: "mood",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 14a4 4 0 0 1-4-4h8a4 4 0 0 1-4 4z" />
      </svg>
    ),
    score: 60,
    scoreLabel: "MOOD SCORE",
    name: "Stress/Mood",
    trend: "Declining",
    trendType: "negative" as const,
    bars: [
      { h: 40 }, { h: 35 }, { h: 30 }, { h: 50 },
      { h: 45 }, { h: 65, type: "highlight" }, { h: 70, type: "highlight" },
    ],
  },
  {
    key: "nutrition",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    score: 75,
    scoreLabel: "NUTRITION SCORE",
    name: "Nutrition",
    trend: "+2% vs last week",
    trendType: "positive" as const,
    bars: [
      { h: 35 }, { h: 40 }, { h: 30 }, { h: 50 },
      { h: 45 }, { h: 60, type: "active" }, { h: 80, type: "active" },
    ],
  },
  {
    key: "adherence",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    score: 90,
    scoreLabel: "ADHERENCE",
    name: "Medication",
    trend: "Perfect Adherence",
    trendType: "positive" as const,
    bars: [
      { h: 50 }, { h: 55 }, { h: 45 }, { h: 60 },
      { h: 65, type: "active" }, { h: 70, type: "highlight" }, { h: 85, type: "highlight" },
    ],
  },
];

export default function DashboardClient({ initialLogs, userEmail }: Props) {
  const [logs, setLogs] = useState(initialLogs);
  const [showForm, setShowForm] = useState(false);
  const [activeNav, setActiveNav] = useState("dashboard");
  const [activeTab, setActiveTab] = useState("overview");
  const router = useRouter();
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    water_intake_liters: 0,
    sleep_hours: 0,
    exercise_minutes: 0,
    diet_notes: "",
  });

  const latest = logs[0];
  const score = latest ? calculateScore(latest) : 0;
  const recommendations = latest
    ? getRecommendations(latest)
    : ["Add your first daily log to get personalized tips."];

  const userName = userEmail ? userEmail.split("@")[0] : "User";
  const initials = userName.slice(0, 2).toUpperCase();

  // Compute overall & brain health from score
  const overallHealth = latest ? Math.min(Math.round(score * 0.78 + 22), 100) : 78;
  const brainHealth = latest ? Math.min(Math.round(score * 0.82 + 18), 100) : 82;

  async function saveLog(e: FormEvent) {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    const payload = {
      ...form,
      water_intake_liters: Number(form.water_intake_liters),
      sleep_hours: Number(form.sleep_hours),
      exercise_minutes: Number(form.exercise_minutes),
    };

    const { data, error } = await supabase
      .from("daily_logs")
      .insert([payload])
      .select("*")
      .single();

    if (!error && data) {
      setLogs((prev) => [data as DailyLog, ...prev].slice(0, 7));
      setForm({
        date: new Date().toISOString().slice(0, 10),
        water_intake_liters: 0,
        sleep_hours: 0,
        exercise_minutes: 0,
        diet_notes: "",
      });
      setShowForm(false);
    }
  }

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  }

  const navItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      key: "records",
      label: "Medical Records",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
    {
      key: "pathway",
      label: "Health Pathway",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
    {
      key: "doctorprep",
      label: "Doctor Prep",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        </svg>
      ),
    },
    {
      key: "profile",
      label: "Profile",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      key: "settings",
      label: "Settings",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
    },
  ];

  const topTabs = ["Overview", "Analysis", "Pathway", "Doctor Tool"];

  return (
    <div className="layout">
      {/* ===== Sidebar ===== */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Nervana AI</h2>
          <span>Digital Sanctuary</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <a
              key={item.key}
              className={`nav-item ${activeNav === item.key ? "active" : ""}`}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav(item.key);
              }}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Log Out
          </button>
        </div>
      </aside>

      {/* ===== Main ===== */}
      <main className="main">
        {/* Top Navigation */}
        <div className="top-nav">
          <div className="top-nav-tabs">
            {topTabs.map((tab) => (
              <button
                key={tab}
                className={`top-nav-tab ${activeTab === tab.toLowerCase().replace(" ", "") ? "active" : ""}`}
                onClick={() => setActiveTab(tab.toLowerCase().replace(" ", ""))}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="top-nav-right">
            <div className="search-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" placeholder="Search patient data..." />
            </div>
            {/* Notification bell */}
            <button className="top-nav-icon" title="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            {/* Help */}
            <button className="top-nav-icon" title="Help">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </button>
            {/* Avatar */}
            <div className="top-nav-avatar">{initials}</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Hero */}
          <div className="hero-section">
            <div className="hero-text">
              <h1>Patient Wellness<br />Landscape</h1>
              <p>
                Your holistic health architecture is evolving. Current analysis
                suggests a strong neurological resilience with opportunities in
                restorative rest.
              </p>
            </div>
            <div className="hero-gauges">
              <Gauge
                value={overallHealth}
                label="Overall Health"
                size={130}
                strokeWidth={10}
                color="#38B2AC"
              />
              <Gauge
                value={brainHealth}
                label="Brain Health"
                size={110}
                strokeWidth={10}
                color="#1A365D"
              />
            </div>
          </div>

          {/* Score Cards */}
          <div className="score-grid">
            {scoreCards.map((card) => (
              <div className="score-card" key={card.key}>
                <div className="score-card-header">
                  <div className={`score-card-icon ${card.key}`}>
                    {card.icon}
                  </div>
                  <div className="score-card-score">
                    <span className="number">{card.score}</span>
                    <span className="label">{card.scoreLabel}</span>
                  </div>
                </div>
                <MiniBars bars={card.bars} />
                <div className="score-card-footer">
                  <span className="score-card-name">{card.name}</span>
                  <span className={`score-card-trend ${card.trendType}`}>
                    {card.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Top Priorities */}
          <div className="priorities-section">
            <div className="priorities-doctor">
              <div className="doctor-avatar">AT</div>
              <div className="doctor-info">
                <h4>Dr. Aris Thorne</h4>
                <span>Chief Medical Officer</span>
              </div>
            </div>
            <div className="priorities-content">
              <h3>Top Priorities</h3>
              <p>Based on current health markers,</p>
              <div className="priority-cards">
                <div className="priority-card">
                  <div className="priority-card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  </div>
                  <div>
                    <h5>Improve sleep duration</h5>
                    <p>Target 7.5 hours per night</p>
                  </div>
                </div>
                <div className="priority-card">
                  <div className="priority-card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                  </div>
                  <div>
                    <h5>Review blood pressure</h5>
                    <p>Slight elevation noted on 10/12</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ===== Add Log Modal ===== */}
      {showForm && (
        <div className="log-form-overlay" onClick={() => setShowForm(false)}>
          <div className="log-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Daily Log
            </div>
            <form onSubmit={saveLog} className="form-grid">
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Water (L)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 2.0"
                  value={form.water_intake_liters || ""}
                  onChange={(e) => setForm({ ...form, water_intake_liters: Number(e.target.value) })}
                />
              </div>
              <div className="form-group">
                <label>Sleep (hours)</label>
                <input
                  type="number"
                  step="0.5"
                  placeholder="e.g. 7.5"
                  value={form.sleep_hours || ""}
                  onChange={(e) => setForm({ ...form, sleep_hours: Number(e.target.value) })}
                />
              </div>
              <div className="form-group">
                <label>Exercise (min)</label>
                <input
                  type="number"
                  placeholder="e.g. 30"
                  value={form.exercise_minutes || ""}
                  onChange={(e) => setForm({ ...form, exercise_minutes: Number(e.target.value) })}
                />
              </div>
              <div className="form-group full-width">
                <label>Diet Notes</label>
                <textarea
                  placeholder="What did you eat today?"
                  value={form.diet_notes}
                  onChange={(e) => setForm({ ...form, diet_notes: e.target.value })}
                />
              </div>
              <div className="modal-actions full-width" style={{ gridColumn: "1 / -1" }}>
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Save Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
