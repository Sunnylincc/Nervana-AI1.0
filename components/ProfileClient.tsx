"use client";

export default function ProfileClient() {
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
          <a className="nav-item" href="/doctor-prep">
            <span className="nav-icon">📄</span> Doctor Prep
          </a>
          <a className="nav-item active" href="/profile">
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
            <p className="doctor-role">Lead Facilitator</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="pf-content-area">
        <header className="mr-topbar">
          <h2 className="pf-page-title">Profile</h2>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <button className="mr-icon-btn">❓</button>
          </div>
        </header>

        <div className="pf-body">
          {/* Profile Header */}
          <div className="pf-header-card">
            <div className="pf-avatar-large">NX</div>
            <div className="pf-header-info">
              <h2 className="pf-name">Patient NX-9021</h2>
              <p className="pf-member-since">Member since October 2023</p>
              <div className="pf-tags">
                <span className="pf-tag">Neuro-Longevity Program</span>
                <span className="pf-tag pf-tag--accent">Active Pathway</span>
              </div>
            </div>
          </div>

          <div className="pf-grid">
            {/* Personal Information */}
            <div className="pf-section-card">
              <h3 className="pf-section-title">Personal Information</h3>
              <div className="pf-field">
                <label>Full Name</label>
                <input type="text" defaultValue="Patient NX-9021" readOnly />
              </div>
              <div className="pf-field">
                <label>Email</label>
                <input type="email" defaultValue="patient@nervana.health" readOnly />
              </div>
              <div className="pf-field-row">
                <div className="pf-field">
                  <label>Date of Birth</label>
                  <input type="text" defaultValue="March 15, 1985" readOnly />
                </div>
                <div className="pf-field">
                  <label>Blood Type</label>
                  <input type="text" defaultValue="O+" readOnly />
                </div>
              </div>
              <div className="pf-field">
                <label>Primary Physician</label>
                <input type="text" defaultValue="Dr. Aris Thorne" readOnly />
              </div>
            </div>

            {/* Health Summary */}
            <div className="pf-section-card">
              <h3 className="pf-section-title">Health Summary</h3>
              <div className="pf-stat-grid">
                <div className="pf-stat">
                  <span className="pf-stat-number">78</span>
                  <span className="pf-stat-label">Overall Health</span>
                </div>
                <div className="pf-stat">
                  <span className="pf-stat-number">84</span>
                  <span className="pf-stat-label">Neuro Index</span>
                </div>
                <div className="pf-stat">
                  <span className="pf-stat-number">75%</span>
                  <span className="pf-stat-label">Pathway Progress</span>
                </div>
                <div className="pf-stat">
                  <span className="pf-stat-number">90</span>
                  <span className="pf-stat-label">Adherence</span>
                </div>
              </div>

              <h4 className="pf-sub-title">Connected Devices</h4>
              <div className="pf-device">
                <span className="pf-device-icon">⌚</span>
                <div>
                  <strong>Nervana Bio-Ring</strong>
                  <p>Last synced: 2 hours ago</p>
                </div>
                <span className="pf-device-status">Connected</span>
              </div>
              <div className="pf-device">
                <span className="pf-device-icon">📱</span>
                <div>
                  <strong>Health App Integration</strong>
                  <p>Apple Health + Google Fit</p>
                </div>
                <span className="pf-device-status">Active</span>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="pf-section-card">
              <h3 className="pf-section-title">Emergency Contact</h3>
              <div className="pf-field">
                <label>Contact Name</label>
                <input type="text" defaultValue="Sarah M. (Spouse)" readOnly />
              </div>
              <div className="pf-field">
                <label>Phone</label>
                <input type="text" defaultValue="+1 (555) 234-5678" readOnly />
              </div>
              <div className="pf-field">
                <label>Relationship</label>
                <input type="text" defaultValue="Spouse" readOnly />
              </div>
            </div>

            {/* Allergies & Conditions */}
            <div className="pf-section-card">
              <h3 className="pf-section-title">Allergies &amp; Conditions</h3>
              <div className="pf-list-group">
                <h4 className="pf-sub-title">Known Allergies</h4>
                <div className="pf-pill-list">
                  <span className="pf-pill pf-pill--warning">Penicillin</span>
                  <span className="pf-pill">Sulfonamides</span>
                </div>
              </div>
              <div className="pf-list-group">
                <h4 className="pf-sub-title">Active Conditions</h4>
                <div className="pf-pill-list">
                  <span className="pf-pill">Mild Hypertension</span>
                  <span className="pf-pill">Pre-diabetic (Managed)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
