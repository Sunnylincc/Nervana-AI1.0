"use client";

import { useState } from "react";

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      className={`st-toggle ${on ? "st-toggle--on" : ""}`}
      onClick={() => setOn(!on)}
      type="button"
    >
      <span className="st-toggle-knob" />
    </button>
  );
}

export default function SettingsClient() {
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
          <a className="nav-item" href="/profile">
            <span className="nav-icon">👤</span> Profile
          </a>
          <a className="nav-item active" href="/settings">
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
      <div className="st-content-area">
        <header className="mr-topbar">
          <h2 className="st-page-title">Settings</h2>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <button className="mr-icon-btn">❓</button>
          </div>
        </header>

        <div className="st-body">
          {/* Notifications */}
          <div className="st-section-card">
            <h3 className="st-section-title">Notifications</h3>
            <p className="st-section-desc">Manage how and when you receive alerts from Nervana AI.</p>
            <div className="st-setting-row">
              <div>
                <strong>Daily Nudges</strong>
                <p>Receive personalized health reminders throughout the day</p>
              </div>
              <Toggle defaultOn={true} />
            </div>
            <div className="st-setting-row">
              <div>
                <strong>Lab Result Alerts</strong>
                <p>Get notified when new lab results are available</p>
              </div>
              <Toggle defaultOn={true} />
            </div>
            <div className="st-setting-row">
              <div>
                <strong>Pathway Updates</strong>
                <p>Weekly summary of your health pathway progress</p>
              </div>
              <Toggle defaultOn={true} />
            </div>
            <div className="st-setting-row">
              <div>
                <strong>Doctor Prep Reminders</strong>
                <p>Reminder 48 hours before scheduled appointments</p>
              </div>
              <Toggle defaultOn={false} />
            </div>
          </div>

          {/* Data & Privacy */}
          <div className="st-section-card">
            <h3 className="st-section-title">Data &amp; Privacy</h3>
            <p className="st-section-desc">Control your data sharing and privacy preferences.</p>
            <div className="st-setting-row">
              <div>
                <strong>Share Data with Clinician</strong>
                <p>Allow Dr. Thorne to access your real-time biometric data</p>
              </div>
              <Toggle defaultOn={true} />
            </div>
            <div className="st-setting-row">
              <div>
                <strong>AI Analysis Consent</strong>
                <p>Permit AI-driven pattern recognition on your health data</p>
              </div>
              <Toggle defaultOn={true} />
            </div>
            <div className="st-setting-row">
              <div>
                <strong>Anonymous Research Contribution</strong>
                <p>Contribute anonymized data to neuro-longevity research</p>
              </div>
              <Toggle defaultOn={false} />
            </div>
          </div>

          {/* Device Sync */}
          <div className="st-section-card">
            <h3 className="st-section-title">Device Sync</h3>
            <p className="st-section-desc">Manage connected devices and sync frequency.</p>
            <div className="st-setting-row">
              <div>
                <strong>Nervana Bio-Ring</strong>
                <p>Continuous sync every 30 minutes</p>
              </div>
              <span className="st-status-badge st-status-badge--connected">Connected</span>
            </div>
            <div className="st-setting-row">
              <div>
                <strong>Apple Health</strong>
                <p>Daily sync at midnight</p>
              </div>
              <span className="st-status-badge st-status-badge--connected">Connected</span>
            </div>
            <div className="st-setting-row">
              <div>
                <strong>Google Fit</strong>
                <p>Not configured</p>
              </div>
              <button className="st-connect-btn">Connect</button>
            </div>
          </div>

          {/* Account */}
          <div className="st-section-card">
            <h3 className="st-section-title">Account</h3>
            <div className="st-account-actions">
              <button className="st-action-btn">Change Password</button>
              <button className="st-action-btn">Export Health Data</button>
              <button className="st-action-btn st-action-btn--danger">Delete Account</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
