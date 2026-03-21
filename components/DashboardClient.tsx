"use client";

import { FormEvent, useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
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

export default function DashboardClient({ initialLogs, userEmail }: Props) {
  const [logs, setLogs] = useState(initialLogs);
  const [showForm, setShowForm] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const router = useRouter();
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    water_intake_liters: 0,
    sleep_hours: 0,
    exercise_minutes: 0,
    diet_notes: ""
  });

  const latest = logs[0];
  const score = latest ? calculateScore(latest) : 0;
  const recommendations = latest ? getRecommendations(latest) : ["Add your first daily log to get personalized tips."];

  const chartData = useMemo(
    () =>
      [...logs]
        .slice(0, 7)
        .reverse()
        .map((log) => ({ date: log.date.slice(5), score: calculateScore(log) })),
    [logs]
  );

  const userName = userEmail ? userEmail.split("@")[0] : "User";
  const initials = userName.slice(0, 2).toUpperCase();

  // Progress circle calculations
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  async function saveLog(e: FormEvent) {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    const payload = {
      ...form,
      water_intake_liters: Number(form.water_intake_liters),
      sleep_hours: Number(form.sleep_hours),
      exercise_minutes: Number(form.exercise_minutes)
    };

    const { data, error } = await supabase.from("daily_logs").insert([payload]).select("*").single();

    if (!error && data) {
      setLogs((prev) => [data as DailyLog, ...prev].slice(0, 7));
      setForm({
        date: new Date().toISOString().slice(0, 10),
        water_intake_liters: 0,
        sleep_hours: 0,
        exercise_minutes: 0,
        diet_notes: ""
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

  return (
    <div className="layout">
      {/* ===== Sidebar ===== */}
      <aside className="sidebar">
        <div className="sidebar-profile">
          <div className="avatar">{initials}</div>
          <h3>{userName}</h3>
          <span className="status-tag">Health Tracking</span>
        </div>

        <nav className="sidebar-nav">
          <a
            className={`nav-item ${activeNav === "home" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveNav("home"); }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Home
          </a>
          <a
            className={`nav-item ${activeNav === "logs" ? "active" : ""}`}
            href="#daily-log"
            onClick={() => setActiveNav("logs")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Health Logs
          </a>
          <a
            className={`nav-item ${activeNav === "tips" ? "active" : ""}`}
            href="#recommendations"
            onClick={() => setActiveNav("tips")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Recovery Tips
          </a>
          <a
            className={`nav-item ${activeNav === "settings" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveNav("settings"); }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            Settings
          </a>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Log Out
          </button>
        </div>
      </aside>

      {/* ===== Main Content ===== */}
      <main className="main">
        {/* Header */}
        <div className="main-header">
          <div>
            <h1>Welcome back, {userName}!</h1>
            <p className="subtitle">
              {latest ? `Last log: ${latest.date}` : "Start tracking your health today"}
            </p>
          </div>
          <div className="header-actions">
            <button className="header-icon-btn" title="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <button className="header-icon-btn" title="Messages">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="metric-grid">
          <div className="metric-card water">
            <div className="metric-card-header">
              <div>
                <div className="metric-label">Water Intake</div>
                <div className="metric-value">
                  {latest?.water_intake_liters ?? 0}<span>L Today</span>
                </div>
              </div>
              <div className="metric-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="metric-card diet">
            <div className="metric-card-header">
              <div>
                <div className="metric-label">Diet Status</div>
                <div className="metric-value" style={{ fontSize: 22 }}>
                  {latest?.diet_notes ? latest.diet_notes.slice(0, 20) : "No notes yet"}
                </div>
              </div>
              <div className="metric-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" stroke="currentColor" fill="none" strokeWidth="2" />
                  <line x1="6" y1="1" x2="6" y2="4" stroke="currentColor" strokeWidth="2" />
                  <line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" strokeWidth="2" />
                  <line x1="14" y1="1" x2="14" y2="4" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="metric-card exercise">
            <div className="metric-card-header">
              <div>
                <div className="metric-label">Exercise Log</div>
                <div className="metric-value">
                  {latest?.exercise_minutes ?? 0}<span>mins</span>
                </div>
              </div>
              <div className="metric-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
                  <path d="M18 5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="currentColor" />
                  <path d="M6 21l3-9 4 2V7" />
                  <path d="M13 7l3 5h4" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Content */}
        <div className="content-grid">
          <div className="content-left">
            {/* Today's Health Log */}
            <div className="card" id="daily-log">
              <div className="card-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Today&apos;s Health Log
              </div>

              {latest ? (
                <div className="health-log-entry">
                  <div className="health-log-info">
                    <span className="log-primary">
                      Sleep: {latest.sleep_hours}hrs &nbsp;&middot;&nbsp; Water: {latest.water_intake_liters}L &nbsp;&middot;&nbsp; Exercise: {latest.exercise_minutes}min
                    </span>
                    <span className="log-secondary">
                      {latest.diet_notes || "No diet notes"}
                    </span>
                  </div>
                  <button className="add-log-btn" onClick={() => setShowForm(true)}>
                    Add Log +
                  </button>
                </div>
              ) : (
                <div className="health-log-entry">
                  <div className="health-log-info">
                    <span className="log-primary">No logs yet today</span>
                    <span className="log-secondary">Start by adding your first health log</span>
                  </div>
                  <button className="add-log-btn" onClick={() => setShowForm(true)}>
                    Add Log +
                  </button>
                </div>
              )}
            </div>

            {/* Progress Chart */}
            <div className="card">
              <div className="card-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                Progress (Last 7 Days)
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ fill: "#3b82f6", strokeWidth: 2, r: 5 }}
                      activeDot={{ r: 7, fill: "#2563eb" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="content-right">
            {/* Recovery Tips */}
            <div className="card" id="recommendations">
              <div className="card-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                Recovery Tips
              </div>
              <div className="tips-list">
                {recommendations.map((tip) => (
                  <div key={tip} className="tip-item">
                    <div className="tip-dot" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recovery Progress */}
            <div className="card">
              <div className="card-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Health Score
              </div>
              <div className="progress-section">
                <div className="progress-circle">
                  <svg viewBox="0 0 160 160">
                    <circle className="track" cx="80" cy="80" r={radius} />
                    <circle
                      className="fill"
                      cx="80"
                      cy="80"
                      r={radius}
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                    />
                  </svg>
                  <div className="progress-label">
                    <span className="progress-title">Score</span>
                    <span className="progress-value">{score}</span>
                    <span className="progress-unit">/100</span>
                  </div>
                </div>
              </div>

              <div className="health-stats">
                <div className="stat-item">
                  <div className="stat-icon sleep">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  </div>
                  <div>
                    <div className="stat-label">Sleep</div>
                    <div className="stat-value">{latest?.sleep_hours ?? 0} hours</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon water-stat">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="stat-label">Water</div>
                    <div className="stat-value">{latest?.water_intake_liters ?? 0} L</div>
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
