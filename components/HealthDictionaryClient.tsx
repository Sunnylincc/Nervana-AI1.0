"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import FloatingChat from "@/components/FloatingChat";

type Term = {
  term: string;
  pronunciation?: string;
  category: string;
  plain: string;
  whyItMatters?: string;
};

type CareRole = {
  title: string;
  shortTitle?: string;
  description: string;
  tip?: string;
};

const medicalTerms: Term[] = [
  {
    term: "Hemoglobin A1c (HbA1c)",
    pronunciation: "hee-moh-gloh-bin A-one-C",
    category: "Blood / Lab",
    plain: "A blood test that shows your average blood sugar level over the past 2–3 months. Unlike a daily finger-prick test, it gives your doctor a longer-term picture of how well your blood sugar is being managed.",
    whyItMatters: "High HbA1c levels indicate poorly controlled blood sugar, which increases the risk of diabetes complications including nerve damage, kidney disease, and cognitive decline.",
  },
  {
    term: "Brain Lesion",
    pronunciation: "lee-zhun",
    category: "Neurology",
    plain: "An area of abnormal tissue in the brain detected on a scan (like an MRI). \"Lesion\" simply means damage or change — it does not automatically mean cancer. Brain lesions can be caused by many things including old mini-strokes, inflammation, or injury.",
    whyItMatters: "Your doctor will look at the size, location, and number of lesions to decide if monitoring or treatment is needed. Most small lesions found incidentally are benign.",
  },
  {
    term: "LDL Cholesterol",
    pronunciation: "el-dee-el",
    category: "Blood / Lab",
    plain: "Often called \"bad\" cholesterol, LDL carries cholesterol particles into your arteries, where they can build up and form plaques that narrow or harden the arteries over time.",
    whyItMatters: "Lower LDL is generally better for heart and brain health. For high-risk patients, doctors often aim for LDL below 70 mg/dL.",
  },
  {
    term: "HDL Cholesterol",
    category: "Blood / Lab",
    plain: "Often called \"good\" cholesterol, HDL acts like a scavenger — it picks up excess cholesterol from your blood vessels and carries it back to the liver to be removed from the body.",
    whyItMatters: "Higher HDL is generally protective. Regular aerobic exercise and a healthy diet are among the best ways to raise your HDL.",
  },
  {
    term: "Blood Pressure (Systolic / Diastolic)",
    category: "Vitals",
    plain: "Blood pressure is measured as two numbers, e.g. 120/80. The top number (systolic) is the pressure when your heart beats. The bottom number (diastolic) is the pressure when your heart rests between beats. Normal is below 120/80.",
    whyItMatters: "Persistently high blood pressure (hypertension) strains your heart and blood vessels, and is a major risk factor for stroke and cognitive decline.",
  },
  {
    term: "Hypertension",
    pronunciation: "hy-per-TEN-shun",
    category: "Conditions",
    plain: "The medical term for chronically high blood pressure — defined as 130/80 mmHg or higher. It is often called a \"silent killer\" because most people have no symptoms.",
    whyItMatters: "Uncontrolled hypertension damages arteries throughout the body and is one of the leading modifiable risk factors for heart attack, stroke, and dementia.",
  },
  {
    term: "White Matter",
    category: "Neurology",
    plain: "The inner part of the brain made up of nerve fibers (axons) that connect different brain regions and allow them to communicate quickly. Think of it as the brain's wiring system.",
    whyItMatters: "White matter changes or lesions can slow down communication between brain regions, affecting memory, processing speed, and coordination.",
  },
  {
    term: "Amyloid",
    pronunciation: "AM-ih-loid",
    category: "Neurology",
    plain: "A protein that normally exists in the body. When it misfolds and clumps together in the brain (called amyloid plaques), it is associated with Alzheimer's disease. A PET scan or spinal fluid test can detect amyloid buildup.",
    whyItMatters: "Amyloid accumulation can begin 10–20 years before memory symptoms appear, making early detection a key focus of preventive brain health research.",
  },
  {
    term: "Tau Protein",
    pronunciation: "taw",
    category: "Neurology",
    plain: "A protein that normally stabilizes the internal skeleton of nerve cells. In Alzheimer's and some other diseases, tau becomes abnormal, forms tangles inside neurons, and disrupts their function.",
    whyItMatters: "Tau tangles correlate closely with the severity of cognitive symptoms. Tau levels can be measured in cerebrospinal fluid or on a PET scan.",
  },
  {
    term: "Biomarker",
    category: "General",
    plain: "A measurable substance in your blood, urine, or imaging that indicates the presence, severity, or risk of a disease. Examples include HbA1c for diabetes, LDL for cardiovascular risk, or amyloid levels for Alzheimer's risk.",
    whyItMatters: "Biomarkers allow doctors to detect problems early — often before symptoms appear — and track whether treatments are working.",
  },
  {
    term: "Inflammation",
    category: "General",
    plain: "The body's natural response to injury or infection. Short-term (acute) inflammation helps healing. Chronic low-grade inflammation — often caused by poor diet, stress, or lack of sleep — quietly damages tissues over time.",
    whyItMatters: "Chronic inflammation is linked to heart disease, diabetes, depression, and neurodegeneration. Lifestyle factors like diet, sleep, and exercise are powerful modulators.",
  },
  {
    term: "Insulin Resistance",
    category: "Metabolic",
    plain: "When your body's cells stop responding normally to insulin (the hormone that regulates blood sugar), causing the pancreas to produce more and more insulin to compensate. This is a precursor to Type 2 diabetes.",
    whyItMatters: "Insulin resistance affects the brain as well as the body — some researchers refer to Alzheimer's as \"Type 3 diabetes\" due to the link between metabolic health and brain function.",
  },
  {
    term: "Neuroplasticity",
    pronunciation: "nyoo-roh-plas-TIS-ih-tee",
    category: "Neurology",
    plain: "The brain's remarkable ability to reorganize itself by forming new neural connections throughout life. Exercise, learning new skills, quality sleep, and social engagement all promote neuroplasticity.",
    whyItMatters: "This means the brain is not fixed — you can actively strengthen it. Lifestyle habits that promote neuroplasticity are a cornerstone of brain health strategies.",
  },
  {
    term: "MRI (Magnetic Resonance Imaging)",
    category: "Imaging",
    plain: "A scan that uses magnetic fields and radio waves (no radiation) to create detailed images of soft tissues including the brain. Different types of MRI (e.g., fMRI, DTI) can reveal brain structure, activity, and connectivity.",
    whyItMatters: "MRI is the primary tool for detecting brain lesions, strokes, tumors, and changes associated with neurodegeneration.",
  },
  {
    term: "Cognitive Score",
    category: "Neurology",
    plain: "A numerical result from a standardized test that measures mental functions such as memory, attention, processing speed, and problem-solving. It is used to track changes in brain function over time.",
    whyItMatters: "A declining cognitive score can be an early warning sign of neurological changes, while an improving score reflects the positive effects of lifestyle or treatment interventions.",
  },
  {
    term: "BMI (Body Mass Index)",
    category: "Metabolic",
    plain: "A simple number calculated from your height and weight (kg/m²). While widely used, BMI is a rough screening tool and does not account for muscle mass, bone density, or where fat is stored in the body.",
    whyItMatters: "BMI is a starting point, not the whole story. Waist circumference and metabolic blood tests often give a more complete picture of health risk.",
  },
  {
    term: "Triglycerides",
    pronunciation: "try-GLIS-er-ides",
    category: "Blood / Lab",
    plain: "A type of fat found in your blood. After you eat, your body converts unused calories into triglycerides and stores them in fat cells. High levels are often linked to excess sugar and refined carbohydrate intake.",
    whyItMatters: "High triglycerides combined with low HDL and high LDL significantly increase cardiovascular and stroke risk.",
  },
  {
    term: "Cortisol",
    category: "Hormones",
    plain: "Your body's primary stress hormone, released by the adrenal glands. Short bursts of cortisol help you respond to challenges. Chronically elevated cortisol — from ongoing stress, poor sleep, or illness — has wide-ranging negative effects.",
    whyItMatters: "Chronically high cortisol can impair memory, shrink the hippocampus (the brain's memory center), raise blood sugar, increase blood pressure, and suppress the immune system.",
  },
  {
    term: "Metabolic Syndrome",
    category: "Metabolic",
    plain: "A cluster of five conditions — high blood pressure, high blood sugar, excess abdominal fat, high triglycerides, and low HDL — that together significantly raise the risk of heart disease, stroke, and diabetes. Having three or more qualifies as metabolic syndrome.",
    whyItMatters: "Metabolic syndrome affects roughly 1 in 3 American adults. It is largely reversible through diet, exercise, and targeted lifestyle changes.",
  },
];

const careTeam: CareRole[] = [
  {
    title: "Attending Physician",
    shortTitle: "Attending",
    description: "The fully licensed, independent doctor who is ultimately responsible for your care. They have completed medical school, residency, and any additional fellowship training. When you are admitted to a hospital or see a specialist, the attending physician oversees your entire treatment plan and makes final decisions.",
    tip: "The attending is the best person to ask about the overall direction of your care and any big decisions.",
  },
  {
    title: "Resident",
    shortTitle: "Resident",
    description: "A fully licensed doctor who graduated from medical school and is now in a hospital-based training program (residency) that lasts 3–7 years depending on the specialty. Residents work under the supervision of an attending physician and handle much of the day-to-day patient care — examinations, ordering tests, writing notes.",
    tip: "You may see your resident more often than your attending, especially in a hospital setting. They are real doctors — not students — and your care is always supervised.",
  },
  {
    title: "Fellow",
    shortTitle: "Fellow",
    description: "A doctor who has completed residency and is doing additional specialty or subspecialty training (a fellowship). For example, a neurologist may do a fellowship in epilepsy or memory disorders. Fellows have significant expertise and see patients independently, still with attending oversight.",
    tip: "A fellow often has deep expertise in a specific area. If you are seeing a specialist, your fellow may be highly knowledgeable about your exact condition.",
  },
  {
    title: "Medical Student",
    shortTitle: "Med Student",
    description: "An enrolled student at a medical school who participates in clinical rotations as part of their training. They can examine patients and help gather information, but cannot prescribe medications or make independent decisions. They are always supervised by residents and attendings.",
    tip: "You always have the right to ask that a medical student not be present during your visit — just let your care team know.",
  },
  {
    title: "Nurse Practitioner (NP)",
    shortTitle: "NP",
    description: "An advanced practice registered nurse with a master's or doctoral degree. In many states, NPs practice independently and can diagnose conditions, prescribe medications, and manage chronic disease — often serving as your primary care provider.",
    tip: "NPs often spend more time with patients and can be an excellent resource for answering questions and coordinating your care.",
  },
  {
    title: "Physician Assistant (PA)",
    shortTitle: "PA",
    description: "A nationally certified and state-licensed medical professional who practices medicine as part of a team with physicians. PAs can examine patients, diagnose illness, prescribe medications, and perform procedures — in virtually every medical setting.",
    tip: "PAs and NPs often bridge the gap between doctor visits and can help you navigate the health system.",
  },
  {
    title: "Registered Nurse (RN)",
    shortTitle: "RN",
    description: "A licensed professional who provides direct patient care — administering medications, monitoring your condition, educating you about your health, and communicating critical changes to the doctor team. Nurses are often your most frequent point of contact in a hospital or clinic.",
    tip: "Never hesitate to call your nurse. They are your frontline advocates and often the first to notice changes in your condition.",
  },
  {
    title: "Care Coordinator / Navigator",
    shortTitle: "Coordinator",
    description: "A healthcare professional (often a nurse or social worker) whose role is to help you navigate the complex healthcare system. They coordinate appointments, referrals, and follow-up tests, help with insurance questions, and ensure nothing falls through the cracks between providers.",
    tip: "If you ever feel overwhelmed by the number of appointments or specialists, ask if a care coordinator can help you manage the process.",
  },
  {
    title: "Neurologist",
    shortTitle: "Neurologist",
    description: "A physician who specializes in disorders of the brain, spinal cord, and nervous system. Neurologists diagnose and treat conditions like Alzheimer's, Parkinson's, epilepsy, stroke, and multiple sclerosis. A neurologist is a specialist — your primary care doctor may refer you to one.",
    tip: "Before your neurology appointment, write down your symptoms, when they started, and anything that makes them better or worse.",
  },
  {
    title: "Cardiologist",
    shortTitle: "Cardiologist",
    description: "A physician who specializes in the heart and vascular system. They manage conditions like high blood pressure, coronary artery disease, heart failure, and abnormal heart rhythms. Brain and heart health are deeply connected — many brain health programs include cardiometabolic monitoring.",
    tip: "Good cardiovascular health is one of the most powerful protectors of long-term brain health.",
  },
  {
    title: "Neuropsychologist",
    shortTitle: "Neuropsychologist",
    description: "A psychologist with specialized training in how the brain affects behavior, mood, and cognition. They perform detailed cognitive assessments (several hours of testing) to identify patterns in memory, attention, language, and executive function that standard screenings may miss.",
    tip: "A neuropsychological evaluation gives a very detailed map of cognitive strengths and weaknesses — useful for early detection and monitoring of brain changes.",
  },
  {
    title: "Pharmacist",
    shortTitle: "Pharmacist",
    description: "A licensed expert in medications — how they work, how they interact with each other, and how to take them safely. Pharmacists are highly accessible and can answer questions about dosing, side effects, and drug interactions without an appointment.",
    tip: "Your pharmacist is an underused resource. If you take multiple medications, ask your pharmacist for a medication review.",
  },
];

const categories = ["All", "Blood / Lab", "Neurology", "Conditions", "Metabolic", "Vitals", "Hormones", "Imaging", "General"];

const pathwayIconSvg = (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="9" width="3" height="5.5" rx="0.5" opacity="0.5"/>
    <rect x="5.5" y="6" width="3" height="8.5" rx="0.5" opacity="0.75"/>
    <rect x="10.5" y="3" width="3" height="11.5" rx="0.5"/>
    <path d="M2 8.5L7 5.5L12 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
  </svg>
);

const settingsIconSvg = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2 4a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/>
    <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
  </svg>
);

const categoryColors: Record<string, string> = {
  "Blood / Lab": "#dc2626",
  "Neurology": "#1A365D",
  "Conditions": "#7c3aed",
  "Metabolic": "#f59e0b",
  "Vitals": "#16a34a",
  "Hormones": "#db2777",
  "Imaging": "#0891b2",
  "General": "#6b7280",
};

type Section = "terms" | "care";

export default function HealthDictionaryClient() {
  const [section, setSection] = useState<Section>("terms");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    return medicalTerms.filter((t) => {
      const matchesQuery =
        query === "" ||
        t.term.toLowerCase().includes(query.toLowerCase()) ||
        t.plain.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === "All" || t.category === category;
      return matchesQuery && matchesCat;
    });
  }, [query, category]);

  const filteredCare = useMemo(() => {
    return careTeam.filter((r) => {
      return (
        query === "" ||
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase())
      );
    });
  }, [query]);

  function toggle(key: string) {
    setExpanded((prev) => (prev === key ? null : key));
  }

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
          <Link className="nav-item" href="/health-pathway"><span className="nav-icon">{pathwayIconSvg}</span> Health Pathway</Link>
          <Link className="nav-item" href="/doctor-prep"><span className="nav-icon">📄</span> Visit Prep</Link>
          <Link className="nav-item" href="/journal"><span className="nav-icon">📓</span> Journal</Link>
          <Link className="nav-item active" href="/health-dictionary"><span className="nav-icon">📖</span> Health Dictionary</Link>
          <Link className="nav-item" href="/profile"><span className="nav-icon">👤</span> Profile</Link>
          <Link className="nav-item" href="/settings"><span className="nav-icon">{settingsIconSvg}</span> Settings</Link>
        </nav>
        <Link
          href="/suggest"
          style={{ display: "flex", alignItems: "center", gap: 6, margin: "12px 16px 0", padding: "8px 12px", border: "1px dashed #38B2AC", borderRadius: 8, color: "#38B2AC", fontSize: 12 }}
        >
          💡 Suggest a Feature
        </Link>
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

          {/* Page header */}
          <div>
            <h1 style={{ margin: "0 0 4px", fontSize: 26, color: "#1f3a61", fontWeight: 700 }}>Health Dictionary</h1>
            <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
              Plain-language explanations of medical terms and care team roles — so you always know what&apos;s being discussed.
            </p>
          </div>

          {/* Search */}
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "#9ca3af" }}>🔍</span>
            <input
              type="text"
              placeholder={section === "terms" ? "Search terms, e.g. HbA1c, inflammation…" : "Search care team roles…"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: "100%", padding: "12px 16px 12px 42px", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 14, color: "#1a202c", background: "#fff", boxSizing: "border-box" }}
            />
          </div>

          {/* Section tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "2px solid #e5e7eb" }}>
            {(["terms", "care"] as Section[]).map((s) => (
              <button
                key={s}
                onClick={() => { setSection(s); setExpanded(null); }}
                style={{
                  padding: "10px 24px",
                  background: "none",
                  border: "none",
                  borderBottom: section === s ? "2px solid #1f3a61" : "2px solid transparent",
                  marginBottom: -2,
                  color: section === s ? "#1f3a61" : "#6b7280",
                  fontWeight: section === s ? 700 : 400,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {s === "terms" ? `Medical Terms (${medicalTerms.length})` : `Care Team (${careTeam.length})`}
              </button>
            ))}
          </div>

          {/* MEDICAL TERMS section */}
          {section === "terms" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Category filter chips */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    style={{
                      padding: "5px 14px",
                      borderRadius: 20,
                      border: category === cat ? "none" : "1px solid #e5e7eb",
                      background: category === cat ? "#1f3a61" : "#f8fafc",
                      color: category === cat ? "#fff" : "#374151",
                      fontSize: 12,
                      cursor: "pointer",
                      fontWeight: category === cat ? 600 : 400,
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredTerms.length === 0 && (
                <p style={{ color: "#6b7280", fontSize: 14 }}>No terms match your search. Try different keywords.</p>
              )}

              {filteredTerms.map((t) => {
                const isOpen = expanded === t.term;
                const tagColor = categoryColors[t.category] || "#6b7280";
                return (
                  <div
                    key={t.term}
                    className="card"
                    style={{ cursor: "pointer", borderLeft: `3px solid ${tagColor}` }}
                    onClick={() => toggle(t.term)}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <h3 style={{ margin: 0, fontSize: 15, color: "#1f3a61", fontWeight: 700 }}>{t.term}</h3>
                          <span style={{ fontSize: 11, padding: "2px 9px", borderRadius: 12, background: tagColor + "18", color: tagColor, fontWeight: 600 }}>
                            {t.category}
                          </span>
                        </div>
                        {t.pronunciation && (
                          <p style={{ margin: "2px 0 0", fontSize: 12, color: "#9ca3af", fontStyle: "italic" }}>/{t.pronunciation}/</p>
                        )}
                      </div>
                      <span style={{ fontSize: 18, color: "#9ca3af", marginLeft: 12, flexShrink: 0, transition: "transform 0.2s", transform: isOpen ? "rotate(90deg)" : "none" }}>›</span>
                    </div>

                    {!isOpen && (
                      <p style={{ margin: "8px 0 0", fontSize: 13, color: "#6b7280", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                        {t.plain}
                      </p>
                    )}

                    {isOpen && (
                      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                        <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.7 }}>{t.plain}</p>
                        {t.whyItMatters && (
                          <div style={{ background: "#eff6ff", borderRadius: 8, padding: "10px 14px" }}>
                            <p style={{ margin: "0 0 3px", fontSize: 12, fontWeight: 700, color: "#1d4ed8" }}>Why it matters for you</p>
                            <p style={{ margin: 0, fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{t.whyItMatters}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* CARE TEAM section */}
          {section === "care" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div className="card" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", marginBottom: 4 }}>
                <p style={{ margin: 0, fontSize: 13, color: "#15803d", lineHeight: 1.6 }}>
                  <strong>Did you know?</strong> Healthcare teams can be large and confusing. You always have the right to ask anyone you meet: <em>&ldquo;What is your role in my care?&rdquo;</em>
                </p>
              </div>

              {filteredCare.length === 0 && (
                <p style={{ color: "#6b7280", fontSize: 14 }}>No roles match your search.</p>
              )}

              {filteredCare.map((role) => {
                const isOpen = expanded === role.title;
                return (
                  <div
                    key={role.title}
                    className="card"
                    style={{ cursor: "pointer", borderLeft: "3px solid #38B2AC" }}
                    onClick={() => toggle(role.title)}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#1f3a61", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                          {role.shortTitle ? role.shortTitle.slice(0, 2).toUpperCase() : role.title.slice(0, 2).toUpperCase()}
                        </div>
                        <h3 style={{ margin: 0, fontSize: 15, color: "#1f3a61", fontWeight: 700 }}>{role.title}</h3>
                      </div>
                      <span style={{ fontSize: 18, color: "#9ca3af", flexShrink: 0, transition: "transform 0.2s", transform: isOpen ? "rotate(90deg)" : "none" }}>›</span>
                    </div>

                    {!isOpen && (
                      <p style={{ margin: "8px 0 0", fontSize: 13, color: "#6b7280", lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                        {role.description}
                      </p>
                    )}

                    {isOpen && (
                      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                        <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.7 }}>{role.description}</p>
                        {role.tip && (
                          <div style={{ background: "#fefce8", borderRadius: 8, padding: "10px 14px" }}>
                            <p style={{ margin: "0 0 3px", fontSize: 12, fontWeight: 700, color: "#854d0e" }}>💡 Patient tip</p>
                            <p style={{ margin: 0, fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{role.tip}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
      <FloatingChat />
    </div>
  );
}
