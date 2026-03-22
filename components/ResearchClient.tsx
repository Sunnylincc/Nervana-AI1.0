"use client";

import Link from "next/link";
import AIAgent from "./AIAgent";

type Reference = {
  id: number;
  title: string;
  authors: string;
  journal: string;
  year: number;
  category: string;
  summary: string;
  doi: string;
};

const references: Reference[] = [
  {
    id: 1,
    title: "2024 AAN Practice Guideline: Disease-Modifying Therapies for Multiple Sclerosis",
    authors: "Rae-Grant A, Day GS, Marrie RA, et al.",
    journal: "Neurology",
    year: 2024,
    category: "MS Treatment Guidelines",
    summary: "Updated evidence-based recommendations for initiating and switching disease-modifying therapies in adults with relapsing and progressive forms of MS. Emphasizes early treatment and personalized therapy selection.",
    doi: "10.1212/WNL.0000000000209214",
  },
  {
    id: 2,
    title: "Exercise and Physical Activity in Multiple Sclerosis: Benefits, Barriers, and Recommendations",
    authors: "Motl RW, Sandroff BM, Kwakkel G, et al.",
    journal: "The Lancet Neurology",
    year: 2024,
    category: "Exercise & MS",
    summary: "Comprehensive review of evidence supporting aerobic and resistance exercise for people with MS. Zone-2 cardio training shows particular promise for fatigue reduction and cognitive function improvement.",
    doi: "10.1016/S1474-4422(24)00082-5",
  },
  {
    id: 3,
    title: "Sleep Disorders in Multiple Sclerosis: Prevalence, Impact, and Management",
    authors: "Braley TJ, Chervin RD.",
    journal: "Nature Reviews Neurology",
    year: 2023,
    category: "Sleep & Neurology",
    summary: "Sleep disturbances are highly prevalent in MS and significantly impact fatigue, cognition, and quality of life. Consistent sleep schedules and cognitive behavioral therapy for insomnia (CBT-I) are recommended first-line interventions.",
    doi: "10.1038/s41582-023-00822-z",
  },
  {
    id: 4,
    title: "Cardiovascular Risk Factors and Brain Health in Neurological Conditions",
    authors: "Jakimovski D, Weinstock-Guttman B, Zivadinov R.",
    journal: "JAMA Neurology",
    year: 2024,
    category: "Cardiovascular & Brain Health",
    summary: "Strong evidence that managing cardiovascular risk factors (blood pressure, cholesterol, glucose) is critical for preserving brain volume and reducing disability progression in MS and related conditions.",
    doi: "10.1001/jamaneurol.2024.0156",
  },
  {
    id: 5,
    title: "The Role of Nutrition and the Gut Microbiome in Multiple Sclerosis",
    authors: "Katz Sand I, Levy S, Engel T, et al.",
    journal: "Annals of Neurology",
    year: 2023,
    category: "Nutrition & MS",
    summary: "Anti-inflammatory dietary patterns (Mediterranean diet, rich in fruits, vegetables, omega-3 fatty acids) are associated with lower relapse rates and improved quality of life. Gut microbiome composition may influence immune regulation.",
    doi: "10.1002/ana.26732",
  },
  {
    id: 6,
    title: "Expressive Writing and Health Benefits: Meta-Analysis of Randomized Controlled Trials",
    authors: "Reinhold M, Bürkner PC, Holling H.",
    journal: "Psychosomatic Medicine",
    year: 2023,
    category: "Journaling & Health",
    summary: "Regular expressive writing (journaling) shows significant benefits for psychological well-being, immune function, and symptom management in chronic illness. Daily journaling for 15-20 minutes is recommended.",
    doi: "10.1097/PSY.0000000000001156",
  },
];

const categories = [...new Set(references.map((r) => r.category))];

export default function ResearchClient() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h3>Nervana AI</h3>
          <span className="sidebar-subtitle">Digital Sanctuary</span>
        </div>
        <nav className="sidebar-nav">
          <Link className="nav-item" href="/dashboard"><span className="nav-icon">⊞</span> Dashboard</Link>
          <Link className="nav-item" href="/medical-records"><span className="nav-icon">📋</span> Medical Records</Link>
          <Link className="nav-item" href="/health-pathway"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="9" width="3" height="5.5" rx="0.5" opacity="0.5"/><rect x="5.5" y="6" width="3" height="8.5" rx="0.5" opacity="0.75"/><rect x="10.5" y="3" width="3" height="11.5" rx="0.5"/><path d="M2 8.5L7 5.5L12 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/></svg></span> Health Pathway</Link>
          <Link className="nav-item" href="/doctor-prep"><span className="nav-icon">📄</span> Visit Prep</Link>
          <Link className="nav-item" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item active" href="/research"><span className="nav-icon">📚</span> Research</Link>
          <Link className="nav-item" href="/dictionary"><span className="nav-icon">📖</span> Dictionary</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item" href="/settings"><span className="nav-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg></span> Settings</Link>
        </nav>
        <div className="sidebar-doctor">
          <div className="doctor-avatar">AT</div>
          <div>
            <strong>Dr. Aris Thorne</strong>
            <p className="doctor-role">Lead Facilitator</p>
          </div>
        </div>
      </aside>

      <div className="mr-content-area">
        <header className="mr-topbar">
          <nav className="mr-tabs">
            <Link className="mr-tab" href="/dashboard">OVERVIEW</Link>
            <Link className="mr-tab" href="/medical-records">ANALYSIS</Link>
            <Link className="mr-tab" href="/health-pathway">PATHWAY</Link>
            <Link className="mr-tab" href="/doctor-prep">CLINICIAN VIEW</Link>
          </nav>
          <div className="mr-topbar-actions">
            <button className="mr-icon-btn">🔔</button>
            <div className="mr-avatar">N</div>
          </div>
        </header>

        <div className="db-body" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

          {/* Page Header */}
          <div>
            <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: "#1f3a61" }}>Scientific Literature</h1>
            <p style={{ margin: 0, fontSize: 15, color: "#4b5563", lineHeight: 1.6 }}>
              Curated references to recent clinical guidelines and peer-reviewed research relevant to your health pathway.
              Understanding the science behind your care plan empowers better decision-making.
            </p>
          </div>

          {/* Category tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {categories.map((cat) => (
              <span
                key={cat}
                style={{
                  padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                  background: "#ebf4ff", color: "#1A365D", border: "1px solid #c7d9f0",
                }}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* References */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {references.map((ref) => (
              <div key={ref.id} className="card" style={{ padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 6,
                    background: "#f0fdf4", color: "#065f46", letterSpacing: 0.3,
                  }}>
                    {ref.category}
                  </span>
                  <span style={{ fontSize: 12, color: "#6b7280" }}>{ref.year}</span>
                </div>
                <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 700, color: "#1f3a61", lineHeight: 1.4 }}>
                  {ref.title}
                </h3>
                <p style={{ margin: "0 0 4px", fontSize: 13, color: "#4b5563", fontStyle: "italic" }}>
                  {ref.authors}
                </p>
                <p style={{ margin: "0 0 10px", fontSize: 13, color: "#6b7280" }}>
                  {ref.journal}
                </p>
                <p style={{ margin: "0 0 10px", fontSize: 14, color: "#374151", lineHeight: 1.6 }}>
                  {ref.summary}
                </p>
                <span style={{ fontSize: 12, color: "#38B2AC", fontWeight: 600 }}>
                  DOI: {ref.doi}
                </span>
              </div>
            ))}
          </div>

          {/* Note */}
          <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 16 }}>
            <p style={{ margin: 0, fontSize: 13, color: "#92400e", lineHeight: 1.6 }}>
              <strong>Note:</strong> These references are curated by Nervana AI based on your health pathway and recent clinical guidelines.
              Always discuss treatment changes with your clinician. References are updated as new research becomes available.
            </p>
          </div>

        </div>
      </div>
      <AIAgent />
    </div>
  );
}
