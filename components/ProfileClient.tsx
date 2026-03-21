"use client";

const topNav = [
  { label: "OVERVIEW", href: "/dashboard" },
  { label: "ANALYSIS", href: "/medical-records" },
  { label: "PATHWAY", href: "/health-pathway" },
  { label: "DOCTOR TOOL", href: "/doctor-prep" },
];

export default function ProfileClient() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">Digital Sanctuary</span>
        </div>

        {/* Doctor profile at top */}
        <div className="pf-sidebar-doctor-top">
          <div className="pf-sidebar-avatar">🧑‍⚕️</div>
          <div>
            <strong>Dr. Aris</strong>
            <p className="doctor-role">Senior Neurologist</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a className="nav-item" href="/dashboard">
            <span className="nav-icon">✧</span> Wellness
          </a>
          <a className="nav-item" href="/medical-records">
            <span className="nav-icon">🧠</span> Brain Vitals
          </a>
          <a className="nav-item" href="/doctor-prep">
            <span className="nav-icon">➕</span> Providers
          </a>
          <a className="nav-item" href="/health-pathway">
            <span className="nav-icon">📊</span> Insights
          </a>
          <a className="nav-item active" href="/profile">
            <span className="nav-icon">👤</span> Profile
          </a>
        </nav>

        <div className="pf-sidebar-bottom">
          <button className="pf-new-assessment-btn">+ New Assessment</button>
          <a className="nav-item" href="/settings">
            <span className="nav-icon">⚙</span> Settings
          </a>
          <a className="nav-item" href="#">
            <span className="nav-icon">❓</span> Support
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="pf-content-area">
        {/* Top Bar */}
        <header className="mr-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "var(--primary)" }}>
              Nervana AI
            </h3>
          </div>
          <div className="mr-topbar-actions">
            <nav className="mr-tabs">
              <a href="/dashboard" className="mr-tab">Wellness</a>
              <a href="/medical-records" className="mr-tab">Brain Vitals</a>
              <a href="/doctor-prep" className="mr-tab">Providers</a>
              <a href="/profile" className="mr-tab mr-tab--active">Profile</a>
            </nav>
            <button className="mr-icon-btn">🔔</button>
            <button className="mr-icon-btn">⚙</button>
            <div className="pf-topbar-avatar">AT</div>
          </div>
        </header>

        <div className="pf-body">
          {/* Top Row: Profile Card + Patient Vitality */}
          <div className="pf-top-row">
            {/* Profile Card */}
            <div className="pf-profile-card">
              <div className="pf-profile-photo">
                <div className="pf-photo-placeholder">AT</div>
                <span className="pf-verified-badge">✓ Verified</span>
              </div>
              <div className="pf-profile-info">
                <h2 className="pf-name">Aris Thorne</h2>
                <div className="pf-health-status">
                  <span className="pf-status-icon">🧠</span>
                  <span>Brain Health Status: <strong>Optimized</strong></span>
                </div>
                <p className="pf-member-since">Nervana Member since 2022</p>
                <div className="pf-profile-actions">
                  <button className="pf-btn-primary">Edit Profile</button>
                  <button className="pf-btn-outlined">Share Records</button>
                </div>
              </div>
            </div>

            {/* Patient Vitality */}
            <div className="pf-vitality-card">
              <h3 className="pf-vitality-title">Patient Vitality</h3>
              <div className="pf-vitality-row">
                <span className="pf-vitality-label">AGE</span>
                <span className="pf-vitality-value">34</span>
              </div>
              <div className="pf-vitality-row">
                <span className="pf-vitality-label">GENDER</span>
                <span className="pf-vitality-value">Male</span>
              </div>
              <div className="pf-vitality-goals">
                <span className="pf-vitality-label">PRIMARY HEALTH GOALS</span>
                <div className="pf-goal-pills">
                  <span className="pf-goal-pill">Improve Sleep</span>
                  <span className="pf-goal-pill">Lower BP</span>
                  <span className="pf-goal-pill">Focus</span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Row: Connected Health Records + Clinical Care Team */}
          <div className="pf-mid-row">
            {/* Connected Health Records */}
            <div className="pf-records-section">
              <div className="pf-section-header">
                <h3 className="pf-section-heading">Connected Health Records</h3>
                <button className="pf-add-provider-btn">
                  <span>🔗</span> Add Provider
                </button>
              </div>

              <div className="pf-provider-card">
                <div className="pf-provider-icon pf-provider-icon--hospital">🏛</div>
                <div className="pf-provider-info">
                  <strong>Mercy Medical</strong>
                  <p>Electronic Health Record (EHR)</p>
                </div>
                <div className="pf-provider-status">
                  <span className="pf-live-dot"></span>
                  <div>
                    <strong>Live Sync</strong>
                    <p>Last updated: 2 hours ago</p>
                  </div>
                </div>
              </div>

              <div className="pf-provider-card">
                <div className="pf-provider-icon pf-provider-icon--lab">🧬</div>
                <div className="pf-provider-info">
                  <strong>City Lab</strong>
                  <p>Diagnostic Results</p>
                </div>
                <div className="pf-provider-status">
                  <span className="pf-active-dot"></span>
                  <div>
                    <strong>Active</strong>
                    <p>Last updated: Oct 24, 2023</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Care Team */}
            <div className="pf-team-section">
              <h3 className="pf-section-heading">Clinical Care Team</h3>

              <div className="pf-team-card">
                <div className="pf-team-avatar">SJ</div>
                <div className="pf-team-info">
                  <strong>Dr. Sarah Jenkins</strong>
                  <p>Neurologist</p>
                </div>
                <div className="pf-team-actions">
                  <button className="pf-team-btn">💬</button>
                  <button className="pf-team-btn">📅</button>
                </div>
              </div>

              <div className="pf-team-card">
                <div className="pf-team-avatar pf-team-avatar--alt">MC</div>
                <div className="pf-team-info">
                  <strong>Dr. Marcus Chen</strong>
                  <p>Primary Care</p>
                </div>
                <div className="pf-team-actions">
                  <button className="pf-team-btn">💬</button>
                  <button className="pf-team-btn">📅</button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: Account Settings & Security */}
          <div className="pf-account-card">
            <h3 className="pf-account-title">
              <span style={{ marginRight: "8px" }}>👥</span>
              Account Settings &amp; Security
            </h3>

            <div className="pf-account-grid">
              <div className="pf-account-field">
                <span className="pf-account-label">REGISTERED EMAIL</span>
                <p className="pf-account-value">a.thorne@nervana.ai</p>
                <button className="pf-link-btn">Change Email</button>
              </div>
              <div className="pf-account-field">
                <span className="pf-account-label">SECURITY PASSWORD</span>
                <p className="pf-account-value">••••••••••••</p>
                <button className="pf-link-btn">Reset Password</button>
              </div>
              <div className="pf-account-field">
                <span className="pf-account-label">TWO-FACTOR AUTH</span>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="pf-2fa-badge">ENABLED</span>
                  <button className="pf-link-btn">Manage 2FA</button>
                </div>
              </div>
            </div>

            <div className="pf-account-footer">
              <button className="pf-deactivate-btn">Deactivate Profile</button>
              <button className="pf-save-btn">Save All Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
