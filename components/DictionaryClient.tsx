"use client";

import { useState } from "react";
import Link from "next/link";
import AIAgent from "./AIAgent";

type Term = {
  id: number;
  term: string;
  category: string;
  plain: string;
  detail: string;
};

type CareRole = {
  title: string;
  icon: string;
  plain: string;
  detail: string;
};

const terms: Term[] = [
  {
    id: 1,
    term: "Hemoglobin A1c (HbA1c)",
    category: "Blood Tests",
    plain: "A 3-month blood sugar average",
    detail:
      "HbA1c measures the percentage of red blood cells that have glucose (sugar) attached to them. Because red blood cells live about 3 months, this test shows your average blood sugar level over that time — not just what it was on one particular day. A result below 5.7% is considered normal. For people with diabetes, the goal is usually below 7%.",
  },
  {
    id: 2,
    term: "LDL Cholesterol",
    category: "Blood Tests",
    plain: "The 'bad' cholesterol that can clog arteries",
    detail:
      'LDL stands for Low-Density Lipoprotein. It carries cholesterol through your bloodstream and can deposit it on the walls of arteries, forming plaques that narrow or block blood flow. This is why it is often called "bad" cholesterol. Lower LDL is generally better for heart and brain health. A level below 100 mg/dL is considered optimal.',
  },
  {
    id: 3,
    term: "Brain Lesion",
    category: "Neurology",
    plain: "An area of damage or change in the brain",
    detail:
      "A brain lesion is any area of the brain that has been damaged or changed from its normal state. In MS, lesions are spots where the immune system has attacked and damaged the myelin (the protective coating around nerve fibres). On an MRI scan they appear as bright white spots. Not all lesions cause symptoms — some are 'silent.' The number, size, and location of lesions help doctors track disease activity.",
  },
  {
    id: 4,
    term: "Myelin",
    category: "Neurology",
    plain: "The protective coating around your nerve fibres",
    detail:
      "Myelin is a fatty substance that wraps around nerve fibres like insulation around an electrical wire. It allows nerve signals to travel quickly and efficiently. In MS, the immune system mistakenly attacks myelin, slowing or interrupting those signals — which is what causes symptoms like weakness, numbness, or vision problems.",
  },
  {
    id: 5,
    term: "MRI (Magnetic Resonance Imaging)",
    category: "Imaging",
    plain: "A detailed scan that creates pictures of the inside of your body using magnets",
    detail:
      "An MRI uses strong magnetic fields and radio waves (no radiation) to create detailed images of organs and tissues. For neurological conditions, brain and spinal cord MRIs are used to detect lesions, monitor disease activity, and track changes over time. You lie still inside a large scanner for 30–60 minutes. You may receive a contrast dye injection to highlight active inflammation.",
  },
  {
    id: 6,
    term: "Disease-Modifying Therapy (DMT)",
    category: "Medications",
    plain: "A medication that slows how quickly MS progresses",
    detail:
      "DMTs do not cure MS or reverse existing damage, but they reduce the frequency and severity of relapses and slow the accumulation of new lesions. They work by calming or redirecting the immune system's attack on the nervous system. There are many types — pills, injections, and infusions — with different effectiveness and side-effect profiles. Your neurologist helps choose the right one for you.",
  },
  {
    id: 7,
    term: "Relapse (also called a Flare or Exacerbation)",
    category: "MS Concepts",
    plain: "A period when MS symptoms get worse or new symptoms appear",
    detail:
      "A relapse is a new or returning symptom that lasts more than 24 hours and is not caused by a fever or infection. Relapses happen because of active inflammation in the brain or spinal cord. They can last days to weeks and may partially or fully resolve. Steroids are often used to shorten the duration. Tracking relapses in your journal helps your care team monitor your disease activity.",
  },
  {
    id: 8,
    term: "Systolic / Diastolic Blood Pressure",
    category: "Vitals",
    plain: "The two numbers in your blood pressure reading (e.g. 120/80)",
    detail:
      "Blood pressure is measured as two numbers. The top number (systolic) is the pressure in your arteries when your heart beats. The bottom number (diastolic) is the pressure when your heart rests between beats. A reading of 120/80 mmHg is considered normal. Readings above 130/80 are considered elevated. High blood pressure strains blood vessels, which can affect brain health over time.",
  },
  {
    id: 9,
    term: "Omega-3 Fatty Acids (DHA / EPA)",
    category: "Supplements",
    plain: "Healthy fats that support brain and heart health",
    detail:
      "DHA (docosahexaenoic acid) and EPA (eicosapentaenoic acid) are types of omega-3 fats found in fatty fish, flaxseed, and fish oil supplements. DHA is a key building block of brain cell membranes and supports cognitive function. EPA has anti-inflammatory properties. Studies suggest omega-3s may help reduce inflammation relevant to MS and support cardiovascular health.",
  },
  {
    id: 10,
    term: "Cognitive Function",
    category: "Neurology",
    plain: "Your brain's ability to think, remember, and process information",
    detail:
      "Cognitive function refers to mental processes such as memory, attention, processing speed, problem-solving, and language. MS can affect cognition in some people due to lesions in areas of the brain involved in these functions. Tracking your cognitive score over time helps identify changes early so they can be addressed.",
  },
];

const careRoles: CareRole[] = [
  {
    title: "Attending Physician",
    icon: "👨‍⚕️",
    plain: "Your lead doctor — fully qualified and ultimately responsible for your care",
    detail:
      "An attending physician has completed all training (medical school, residency, and often fellowship) and is fully licensed to practice independently. They are the senior doctor on your care team and make final decisions about your diagnosis and treatment. When you see 'Dr. [Name],' this is typically the attending.",
  },
  {
    title: "Fellow",
    icon: "🩺",
    plain: "A specialist doctor doing advanced training in a specific area (e.g. neurology)",
    detail:
      "A fellow has already completed medical school and residency. They are now pursuing subspecialty training (for example, a neurology fellow is training specifically in brain and nervous system diseases). Fellows see patients under the supervision of an attending physician and are highly knowledgeable in their specialty area.",
  },
  {
    title: "Resident",
    icon: "🏥",
    plain: "A doctor who has finished medical school and is doing on-the-job training",
    detail:
      "A resident is a fully qualified medical doctor (MD or DO) who is completing practical training after medical school. Residency typically lasts 3–7 years depending on the specialty. Residents work under the supervision of attending physicians. They are learning and may be the first doctor you speak with during a hospital visit.",
  },
  {
    title: "Medical Student",
    icon: "📚",
    plain: "A student learning to become a doctor — training under close supervision",
    detail:
      "Medical students are enrolled in a 4-year medical school programme. In their clinical years (years 3–4) they rotate through hospital departments to gain practical experience. They work under close supervision and may participate in your care as part of their education. You can always ask who is in the room and their role.",
  },
  {
    title: "Nurse Practitioner (NP) / Physician Assistant (PA)",
    icon: "🧑‍⚕️",
    plain: "Advanced practice clinicians who can diagnose, treat, and prescribe independently or with oversight",
    detail:
      "NPs and PAs have advanced degrees and clinical training. They can examine patients, order tests, diagnose conditions, and prescribe medications. In many MS clinics, an NP or PA may coordinate your day-to-day care, manage medication questions, and provide follow-up — working alongside the neurologist.",
  },
  {
    title: "Neurologist",
    icon: "🧠",
    plain: "A doctor who specialises in brain and nervous system conditions",
    detail:
      "A neurologist is a physician (MD or DO) who has completed residency training in neurology — the specialty focused on the brain, spinal cord, and nerves. They diagnose and manage conditions like MS, epilepsy, Parkinson's disease, and stroke. For MS patients, the neurologist is typically the primary specialist overseeing disease management.",
  },
  {
    title: "Care Coordinator / Navigator",
    icon: "📋",
    plain: "A person who helps you navigate appointments, referrals, and resources",
    detail:
      "A care coordinator helps connect you to the right services, schedules appointments, assists with insurance prior authorisations, and ensures communication between your care team members. They are not doctors but play a crucial role in making sure nothing falls through the cracks — especially helpful when managing a complex condition like MS.",
  },
];

const categories = [...new Set(terms.map((t) => t.category))];

export default function DictionaryClient() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedTerm, setExpandedTerm] = useState<number | null>(null);
  const [expandedRole, setExpandedRole] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"terms" | "team">("terms");

  const filtered = terms.filter((t) => {
    const matchSearch =
      t.term.toLowerCase().includes(search.toLowerCase()) ||
      t.plain.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    return matchSearch && matchCat;
  });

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
          <Link className="nav-item" href="/research"><span className="nav-icon">📚</span> Research</Link>
          <Link className="nav-item active" href="/dictionary"><span className="nav-icon">📖</span> Dictionary</Link>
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
          {/* Header */}
          <div>
            <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: "#1f3a61" }}>Health Dictionary</h1>
            <p style={{ margin: 0, fontSize: 15, color: "#4b5563", lineHeight: 1.6 }}>
              Plain-language explanations of medical terms and the people on your care team — so you always know what is being talked about.
            </p>
          </div>

          {/* Tab switcher */}
          <div style={{ display: "flex", gap: 4, background: "#f1f5f9", padding: 4, borderRadius: 12, width: "fit-content" }}>
            <button
              onClick={() => setActiveTab("terms")}
              style={{
                padding: "8px 20px", borderRadius: 10, fontWeight: 600, fontSize: 14,
                background: activeTab === "terms" ? "#fff" : "transparent",
                color: activeTab === "terms" ? "#1f3a61" : "#6b7280",
                border: "none", cursor: "pointer",
                boxShadow: activeTab === "terms" ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
              }}
            >
              📖 Medical Terms
            </button>
            <button
              onClick={() => setActiveTab("team")}
              style={{
                padding: "8px 20px", borderRadius: 10, fontWeight: 600, fontSize: 14,
                background: activeTab === "team" ? "#fff" : "transparent",
                color: activeTab === "team" ? "#1f3a61" : "#6b7280",
                border: "none", cursor: "pointer",
                boxShadow: activeTab === "team" ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
              }}
            >
              👥 Care Team Roles
            </button>
          </div>

          {activeTab === "terms" && (
            <>
              {/* Search + filter */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: "8px 14px", gap: 8, flex: "1 1 240px" }}>
                  <span style={{ color: "#9ca3af" }}>🔍</span>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search terms…"
                    style={{ border: "none", outline: "none", fontSize: 14, color: "#374151", background: "transparent", width: "100%" }}
                  />
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {["All", ...categories].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      style={{
                        padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                        border: activeCategory === cat ? "2px solid #1A365D" : "1px solid #e5e7eb",
                        background: activeCategory === cat ? "#ebf4ff" : "#f8fafc",
                        color: activeCategory === cat ? "#1A365D" : "#6b7280",
                        cursor: "pointer",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Term cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {filtered.length === 0 && (
                  <p style={{ color: "#6b7280", fontSize: 14, padding: "20px 0" }}>No terms match your search.</p>
                )}
                {filtered.map((t) => (
                  <div
                    key={t.id}
                    className="card"
                    style={{ cursor: "pointer", transition: "box-shadow 0.15s" }}
                    onClick={() => setExpandedTerm(expandedTerm === t.id ? null : t.id)}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 5, background: "#ede9fe", color: "#5b21b6" }}>
                            {t.category}
                          </span>
                        </div>
                        <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#1f3a61" }}>{t.term}</h3>
                        <p style={{ margin: 0, fontSize: 14, color: "#38B2AC", fontWeight: 600 }}>{t.plain}</p>
                      </div>
                      <span style={{ fontSize: 18, color: "#9ca3af", marginLeft: 12, lineHeight: 1 }}>
                        {expandedTerm === t.id ? "▲" : "▼"}
                      </span>
                    </div>
                    {expandedTerm === t.id && (
                      <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #f1f5f9" }}>
                        <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.8 }}>{t.detail}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "team" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p style={{ margin: "0 0 4px", fontSize: 14, color: "#4b5563", lineHeight: 1.6 }}>
                Understanding who you are speaking with helps you ask the right questions and know who to contact for what.
              </p>
              {careRoles.map((role) => (
                <div
                  key={role.title}
                  className="card"
                  style={{ cursor: "pointer" }}
                  onClick={() => setExpandedRole(expandedRole === role.title ? null : role.title)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      <span style={{ fontSize: 28 }}>{role.icon}</span>
                      <div>
                        <h3 style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 700, color: "#1f3a61" }}>{role.title}</h3>
                        <p style={{ margin: 0, fontSize: 14, color: "#38B2AC", fontWeight: 600 }}>{role.plain}</p>
                      </div>
                    </div>
                    <span style={{ fontSize: 18, color: "#9ca3af", marginLeft: 12 }}>
                      {expandedRole === role.title ? "▲" : "▼"}
                    </span>
                  </div>
                  {expandedRole === role.title && (
                    <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #f1f5f9" }}>
                      <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.8 }}>{role.detail}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AIAgent />
    </div>
  );
}
