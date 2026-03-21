"use client";

export default function DoctorPrepClient() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">Digital Sanctuary</span>
        </div>
        <nav className="sidebar-nav">
          <a className="nav-item" href="/dashboard">
            <span className="nav-icon">⊞</span> Dashboard
          </a>
          <a className="nav-item" href="/medical-records">
            <span className="nav-icon">📋</span> Medical Records
          </a>
          <a className="nav-item" href="/health-pathway">
            <span className="nav-icon">✧</span> Health Pathway
          </a>
          <a className="nav-item active" href="/doctor-prep">
            <span className="nav-icon">📄</span> Doctor Prep
          </a>
          <a className="nav-item" href="/profile">
            <span className="nav-icon">👤</span> Profile
          </a>
          <a className="nav-item" href="/settings">
            <span className="nav-icon">⚙</span> Settings
          </a>
        </nav>
        <div className="sidebar-doctor">
          <div className="doctor-avatar">AT</div>
          <div>
            <strong>Dr. Aris Thorne</strong>
            <p className="doctor-role">Neurology Specialist</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dp-content-area">
        {/* Top Bar */}
        <header className="mr-topbar">
          <div>
            <h2 className="dp-page-title">Doctor Prep Report</h2>
            <p className="dp-page-meta">VISIT DATE: OCT 24, 2023 &bull; PATIENT ID: NX-9021</p>
          </div>
          <div className="mr-topbar-actions">
            <button className="dp-share-btn">
              <span style={{ marginRight: "6px" }}>📤</span> Share Report
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="dp-body">
          {/* Main Column */}
          <div className="dp-main-col">
            {/* Key Changes */}
            <div className="dp-changes-card">
              <div className="dp-changes-header">
                <h3 className="dp-changes-title">Key Changes Since Last Visit</h3>
                <span className="dp-interval-badge">30 DAY INTERVAL</span>
              </div>
              <div className="dp-metrics-row">
                <div className="dp-metric-box">
                  <span className="dp-metric-label">BLOOD PRESSURE</span>
                  <div className="dp-metric-value-row">
                    <span className="dp-metric-big">118/76</span>
                    <span className="dp-metric-change dp-metric-change--good">↓ 5<br />pts</span>
                  </div>
                </div>
                <div className="dp-metric-box">
                  <span className="dp-metric-label">SLEEP DURATION</span>
                  <div className="dp-metric-value-row">
                    <span className="dp-metric-big">7.2</span>
                    <span className="dp-metric-unit">hrs</span>
                    <span className="dp-metric-change dp-metric-change--good">↑ 1<br />hr</span>
                  </div>
                </div>
                <div className="dp-metric-box">
                  <span className="dp-metric-label">AVG. HEART RATE</span>
                  <div className="dp-metric-value-row">
                    <span className="dp-metric-big">64</span>
                    <span className="dp-metric-unit">bpm</span>
                    <span className="dp-metric-change dp-metric-change--neutral">Stable</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions for Doctor */}
            <div className="dp-questions-card">
              <div className="dp-questions-header">
                <div className="dp-questions-icon">❓</div>
                <h3 className="dp-questions-title">Questions for your Doctor</h3>
              </div>

              <div className="dp-question-item">
                <span className="dp-question-check">✓</span>
                <div>
                  <p className="dp-question-text">
                    Is my current BP target appropriate for my brain health risk profile?
                  </p>
                  <p className="dp-question-rationale">
                    <em>Rationale: Recent literature suggests lower targets may preserve white
                    matter integrity in your demographic.</em>
                  </p>
                </div>
              </div>

              <div className="dp-question-item">
                <span className="dp-question-check">✓</span>
                <div>
                  <p className="dp-question-text">
                    Should we adjust my magnesium dosage based on the improved sleep latency trends?
                  </p>
                  <p className="dp-question-rationale">
                    <em>Rationale: You&apos;ve reached consistent deep sleep targets 4/7 nights per
                    week.</em>
                  </p>
                </div>
              </div>

              <div className="dp-question-item">
                <span className="dp-question-check">✓</span>
                <div>
                  <p className="dp-question-text">
                    Do my slight tremors during focus exercises warrant an early MRI review?
                  </p>
                  <p className="dp-question-rationale">
                    <em>Rationale: AI pattern recognition flagged a subtle increase in micro-tremor
                    frequency during week 3.</em>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="dp-side-col">
            {/* Suggested Topics */}
            <div className="dp-topics-card">
              <h3 className="dp-topics-title">Suggested Topics</h3>

              <div className="dp-topic-item">
                <div className="dp-topic-icon">💊</div>
                <div>
                  <strong>Medication Interactions</strong>
                  <p>Discuss synergy between Vitamin D3 and your current Lisinopril prescription.</p>
                </div>
              </div>

              <div className="dp-topic-item">
                <div className="dp-topic-icon">🧂</div>
                <div>
                  <strong>Sodium Sensitivity</strong>
                  <p>Review the impact of Mediterranean diet shifts on your systemic inflammation markers.</p>
                </div>
              </div>

              <div className="dp-topic-item">
                <div className="dp-topic-icon">🧠</div>
                <div>
                  <strong>Cognitive Load</strong>
                  <p>Address the &ldquo;Brain Fog&rdquo; reported on Tuesday mornings after high-intensity workdays.</p>
                </div>
              </div>
            </div>

            {/* Clinician Brief */}
            <div className="dp-brief-card">
              <h3 className="dp-brief-title">Clinician Brief</h3>
              <div className="dp-brief-body">
                <div className="dp-brief-priority">
                  <span className="dp-priority-dot"></span>
                  <span className="dp-priority-label">PRIORITY NOTE</span>
                </div>
                <p className="dp-brief-text">
                  Patient has shown significant improvement in <strong>vagal tone</strong> and{" "}
                  <strong>sleep hygiene</strong>, but reports intermittent orthostatic hypotension.
                </p>
                <div className="dp-brief-score">
                  <span>Reliability Score:</span>
                  <strong>94% High</strong>
                </div>
              </div>
              <button className="dp-goals-btn">Edit Visit Goals</button>
            </div>
          </div>
        </div>
      </div>

      {/* Print FAB */}
      <button className="dp-fab">🖨</button>
    </div>
  );
}
