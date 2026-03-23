"use client";

import { useState } from "react";
import Link from "next/link";

const modelOptions = ["Claude Sonnet", "OpenAI GPT-4o", "OpenAI GPT-4.1 mini"];

export default function MedicalRecordsClient() {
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
          <Link className="nav-item" href="/dashboard">
            <span className="nav-icon">⊞</span> Dashboard
          </Link>
          <Link className="nav-item active" href="/medical-records">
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
      <div className="mr-content-area">
        {/* Top Bar */}
        <header className="mr-topbar">
          <nav className="mr-tabs">
            <Link className="mr-tab" href="/dashboard">OVERVIEW</Link>
            <Link className="mr-tab mr-tab--active" href="/medical-records">ANALYSIS</Link>
            <Link className="mr-tab" href="/health-pathway">PATHWAY</Link>
            <Link className="mr-tab" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <div className="mr-search">
              <span className="mr-search-icon">🔍</span>
              <input type="text" placeholder="Search records..." className="mr-search-input" />
            </div>
            <button className="mr-icon-btn">🔔</button>
            <button className="mr-icon-btn">❓</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        {/* Body with two-column layout */}
        <div className="mr-body">
          {/* Left Column */}
          <div className="mr-main-col">
            <h1 className="mr-title">
              Medical Integration &amp;<br />Analysis
            </h1>
            <p className="mr-subtitle">
              Your digital health sanctuary translates complex medical data into actionable
              neuro-insights. We monitor the vital intersections of your physical health and
              cognitive longevity.
            </p>

            {/* Clinical Laboratory Results */}
            <div className="mr-card">
              <div className="mr-card-header">
                <div className="mr-card-icon mr-card-icon--lab">🧪</div>
                <div>
                  <h3 className="mr-card-title">Clinical Laboratory Results</h3>
                  <p className="mr-card-date">Last updated: Oct 24, 2023</p>
                </div>
                <span className="mr-insights-badge">4 NEW INSIGHTS</span>
              </div>

              {/* LDL Cholesterol */}
              <div className="mr-lab-row">
                <div className="mr-lab-metric">
                  <h4>LDL Cholesterol</h4>
                  <div className="mr-lab-values">
                    <span className="mr-lab-number">110</span>
                    <span className="mr-lab-unit">mg/dL</span>
                    <span className="mr-lab-target">Target: &lt; 100 mg/dL</span>
                  </div>
                  <span className="mr-badge mr-badge--moderate">MODERATE</span>
                </div>
                <div className="mr-insight-box mr-insight-box--brain">
                  <p>
                    <strong>Brain Insight:</strong> Elevating your HDL/LDL ratio supports vascular
                    integrity in the hippocampus, critical for long-term memory formation.
                  </p>
                </div>
              </div>

              {/* HbA1c */}
              <div className="mr-lab-row">
                <div className="mr-lab-metric">
                  <h4>
                    HbA1c<br />
                    <span className="mr-lab-metric-sub">(Glycemic Index)</span>
                  </h4>
                  <div className="mr-lab-values">
                    <span className="mr-lab-number">5.2%</span>
                    <span className="mr-lab-target">Target: 4.8% - 5.6%</span>
                  </div>
                  <span className="mr-badge mr-badge--optimal">OPTIMAL</span>
                </div>
                <div className="mr-insight-box mr-insight-box--wellness">
                  <p>
                    Stable glucose levels reduce neuro-inflammation and protect the blood-brain
                    barrier. No immediate action required.
                  </p>
                </div>
              </div>
            </div>

            {/* Biometric Vitals */}
            <div className="mr-card">
              <div className="mr-card-header">
                <div className="mr-card-icon mr-card-icon--vitals">💓</div>
                <div>
                  <h3 className="mr-card-title">Biometric Vitals</h3>
                  <p className="mr-card-date">Real-time sync from Nervana Bio-Ring</p>
                </div>
              </div>

              <div className="mr-vitals-grid">
                <div className="mr-vital-card">
                  <div className="mr-vital-header">
                    <span className="mr-vital-label">BLOOD PRESSURE</span>
                    <span className="mr-vital-value mr-vital-value--warning">135/85</span>
                  </div>
                  <div className="mr-vital-insight">
                    <h5>Critical Insight:</h5>
                    <p>
                      Your slightly high blood pressure is a key factor we can address to improve
                      your overall brain health score. High systolic pressure correlates with
                      microvascular strain.
                    </p>
                  </div>
                </div>

                <div className="mr-vital-card">
                  <div className="mr-vital-header">
                    <span className="mr-vital-label">RESTING HR</span>
                    <span className="mr-vital-value mr-vital-value--good">62 BPM</span>
                  </div>
                  <div className="mr-vital-insight">
                    <h5>Wellness Insight:</h5>
                    <p>
                      Excellent cardiovascular efficiency. This suggests strong parasympathetic tone,
                      which is vital for restorative sleep and cognitive recovery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="mr-side-col">
            {/* Re-sync Button */}
            <button className="mr-resync-btn">
              <span className="mr-resync-icon">⟳</span>
              RE-SYNC CLINICAL DATA
            </button>

            {/* Neuro-Longevity Index */}
            <div className="mr-neuro-card">
              <h3>Neuro-Longevity Index</h3>
              <div className="mr-neuro-score">
                <span className="mr-neuro-number">84</span>
                <span className="mr-neuro-max">/ 100</span>
              </div>
              <div className="mr-neuro-bar-row">
                <span>Physical Contribution</span>
                <span>72%</span>
              </div>
              <div className="mr-progress-bar">
                <div className="mr-progress-fill" style={{ width: "72%" }} />
              </div>
              <p className="mr-neuro-note">
                &ldquo;The integration of your BP and LDL data currently accounts for a 12-point
                potential growth in your score.&rdquo;
              </p>
            </div>

            {/* Current Pathway */}
            <div className="mr-card mr-pathway-card">
              <h3 className="mr-pathway-title">
                <span className="mr-pathway-icon">🧬</span> Current Pathway
              </h3>
              <div className="mr-pathway-item">
                <span className="mr-pathway-dot mr-pathway-dot--active" />
                <div>
                  <strong>Omega-3 DHA/EPA</strong>
                  <p>2000mg Daily</p>
                </div>
              </div>
              <div className="mr-pathway-item">
                <span className="mr-pathway-dot mr-pathway-dot--active" />
                <div>
                  <strong>Lisinopril</strong>
                  <p>10mg Daily (Targeting BP)</p>
                </div>
              </div>
              <div className="mr-pathway-item">
                <span className="mr-pathway-dot" />
                <div>
                  <strong>B-Complex</strong>
                  <p>Resuming next week</p>
                </div>
              </div>
              <button className="mr-pharmacopeia-btn">VIEW FULL PHARMACOPEIA</button>
            </div>

            {/* Next Milestone */}
            <div className="mr-milestone-card">
              <div className="mr-milestone-img" />
              <div className="mr-milestone-content">
                <span className="mr-milestone-label">NEXT MILESTONE</span>
                <h4>Quarterly Neurology Panel</h4>
                <p>Scheduled for Nov 15th at Mercy Medical.</p>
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
