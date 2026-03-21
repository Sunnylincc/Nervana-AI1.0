"use client";

import { FormEvent, useMemo, useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { calculateScore, getRecommendations } from "@/lib/score";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";

type DailyLog = {
  id: string;
  created_at: string;
  date: string;
  water_intake_liters: number;
  sleep_hours: number;
  exercise_minutes: number;
  diet_notes: string;
};

export default function DashboardClient({ initialLogs }: { initialLogs: DailyLog[] }) {
  const [logs, setLogs] = useState(initialLogs);
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    water_intake_liters: 0,
    sleep_hours: 0,
    exercise_minutes: 0,
    diet_notes: ""
  });

  const latest = logs[0];
  const score = latest ? calculateScore(latest) : 0;
  const recommendations = latest ? getRecommendations(latest) : ["Add your first daily log."];

  const chartData = useMemo(
    () =>
      [...logs]
        .slice(0, 7)
        .reverse()
        .map((log) => ({ date: log.date.slice(5), score: calculateScore(log) })),
    [logs]
  );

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
      setForm((prev) => ({ ...prev, diet_notes: "" }));
    }
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">Digital Sanctuary</span>
        </div>
        <nav className="sidebar-nav">
          <a className="nav-item active" href="/dashboard">
            <span className="nav-icon">⊞</span> Dashboard
          </a>
          <a className="nav-item" href="/medical-records">
            <span className="nav-icon">📋</span> Medical Records
          </a>
          <a className="nav-item" href="#">
            <span className="nav-icon">✧</span> Health Pathway
          </a>
          <a className="nav-item" href="#">
            <span className="nav-icon">📄</span> Doctor Prep
          </a>
          <a className="nav-item" href="#">
            <span className="nav-icon">👤</span> Profile
          </a>
          <a className="nav-item" href="#">
            <span className="nav-icon">⚙</span> Settings
          </a>
        </nav>
      </aside>

      <main className="main">
        <h1>Health Dashboard</h1>
        <div className="metric-grid">
          <div className="card">
            <strong>Water</strong>
            <p>{latest?.water_intake_liters ?? 0} L</p>
          </div>
          <div className="card">
            <strong>Sleep</strong>
            <p>{latest?.sleep_hours ?? 0} hrs</p>
          </div>
          <div className="card">
            <strong>Exercise</strong>
            <p>{latest?.exercise_minutes ?? 0} min</p>
          </div>
          <div className="card">
            <strong>Score</strong>
            <p>{score}/100</p>
          </div>
        </div>

        <div className="card" id="daily-log" style={{ marginBottom: 16 }}>
          <h3>Daily Log Input</h3>
          <form onSubmit={saveLog} className="form-grid">
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <input
              type="number"
              step="0.1"
              placeholder="Water (L)"
              value={form.water_intake_liters}
              onChange={(e) => setForm({ ...form, water_intake_liters: Number(e.target.value) })}
            />
            <input
              type="number"
              step="0.1"
              placeholder="Sleep (hours)"
              value={form.sleep_hours}
              onChange={(e) => setForm({ ...form, sleep_hours: Number(e.target.value) })}
            />
            <input
              type="number"
              placeholder="Exercise (minutes)"
              value={form.exercise_minutes}
              onChange={(e) => setForm({ ...form, exercise_minutes: Number(e.target.value) })}
            />
            <textarea
              placeholder="Diet notes"
              value={form.diet_notes}
              onChange={(e) => setForm({ ...form, diet_notes: e.target.value })}
              style={{ gridColumn: "1 / -1" }}
            />
            <button type="submit" style={{ width: 160 }}>
              Save Daily Log
            </button>
          </form>
        </div>

        <div className="card" id="recommendations" style={{ marginBottom: 16 }}>
          <h3>Recommendations</h3>
          <ul>
            {recommendations.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>Progress (Last 7 Days)</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
