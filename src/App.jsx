import { useState } from "react";
import "./App.css";

import { facultyDocuments, readinessRules } from "./data/facultyDemoData";

import {
  extractEvidence,
  buildFacultyProfile,
  calculateReadiness,
  getWorkflowMetrics,
} from "./services/facultyAiPipeline";

import DocumentCenter from "./components/DocumentCenter";
import EvidenceReview from "./components/EvidenceReview";
import FacultyProfile from "./components/FacultyProfile";
import Architecture from "./components/Architecture";
import ExportCenter from "./components/ExportCenter";
import DemoMode from "./components/DemoMode";
import GapAnalysis from "./components/GapAnalysis";
import FacultyAnalytics from "./components/FacultyAnalytics";
import IBMShowcase from "./components/IBMShowcase";

import ThemeToggle from "./components/ThemeToggle";

function MetricCard({ title, value }) {
  return (
    <div className="metric-card">
      <span>{title}</span>
      <h2>{value}</h2>
    </div>
  );
}

function Dashboard({ profile, readiness, metrics }) {
  return (
    <>
      <section className="metrics-grid">
        <MetricCard title="Documents" value={metrics.documents} />

        <MetricCard title="Evidence Extracted" value={metrics.evidenceItems} />

        <MetricCard
          title="Profile Completeness"
          value={`${metrics.profileCompleteness}%`}
        />

        <MetricCard title="Missing Items" value={metrics.missingItems} />
      </section>

      <section className="content-grid">
        <div className="panel">
          <h3>Faculty Profile</h3>

          <p>
            <strong>{profile.name}</strong>
          </p>

          <p>{profile.designation}</p>

          <p>
            Generated using IBM Granite-powered profile synthesis from verified
            faculty evidence.
          </p>
        </div>

        <div className="panel">
          <h3>Accreditation Readiness</h3>

          {readiness.items.map((item) => (
            <div key={item.id} className="readiness-row">
              <span>{item.label}</span>

              <span className={item.status === "Ready" ? "ready" : "pending"}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Processed Documents</h3>

        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {facultyDocuments.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.name}</td>
                <td>{doc.type}</td>
                <td>{doc.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h3>AI Insights</h3>

        <ul>
          <li>Strong publication portfolio detected.</li>

          <li>Accreditation contribution evidence identified.</li>

          <li>FDP documentation successfully extracted.</li>

          <li>Patent evidence requires manual validation.</li>
        </ul>
      </section>
    </>
  );
}

function App() {
  const [page, setPage] = useState("dashboard");

  const evidence = extractEvidence(facultyDocuments);

  const profile = buildFacultyProfile(evidence);

  const readiness = calculateReadiness(profile, readinessRules);

  const metrics = getWorkflowMetrics(facultyDocuments, profile, readiness);

  const [dark, setDark] = useState(false);

  return (
    <div className={`dashboard ${dark ? "dark-mode" : ""}`}>
      <header className="header">
        <div>
          <h1>Faculty360 AI</h1>

          <p>Faculty Digital Profile Builder powered by IBM Granite Models</p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <div className="score-card">
            <span>NBA / NAAC Readiness</span>

            <h2>{readiness.score}%</h2>
          </div>

          <ThemeToggle dark={dark} setDark={setDark} />
        </div>
      </header>

      <div className="nav-tabs">
        <button
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={page === "documents" ? "active" : ""}
          onClick={() => setPage("documents")}
        >
          Documents
        </button>

        <button
          className={page === "review" ? "active" : ""}
          onClick={() => setPage("review")}
        >
          Evidence Review
        </button>

        <button
          className={page === "profile" ? "active" : ""}
          onClick={() => setPage("profile")}
        >
          Faculty Profile
        </button>

        <button
          className={page === "architecture" ? "active" : ""}
          onClick={() => setPage("architecture")}
        >
          Architecture
        </button>

        <button
          className={page === "export" ? "active" : ""}
          onClick={() => setPage("export")}
        >
          Export Center
        </button>

        <button
          className={page === "demo" ? "active" : ""}
          onClick={() => setPage("demo")}
        >
          Demo Mode
        </button>

        <button
          className={page === "gap" ? "active" : ""}
          onClick={() => setPage("gap")}
        >
          Gap Analysis
        </button>

        <button
          className={page === "analytics" ? "active" : ""}
          onClick={() => setPage("analytics")}
        >
          Faculty Analytics
        </button>

        <button
          className={page === "ibm" ? "active" : ""}
          onClick={() => setPage("ibm")}
        >
          IBM Showcase
        </button>
      </div>

      {page === "dashboard" && (
        <Dashboard profile={profile} readiness={readiness} metrics={metrics} />
      )}

      {page === "documents" && <DocumentCenter />}

      {page === "review" && <EvidenceReview documents={facultyDocuments} />}

      {page === "profile" && <FacultyProfile profile={profile} />}

      {page === "architecture" && <Architecture />}

      {page === "export" && (
        <ExportCenter profile={profile} readiness={readiness} />
      )}

      {page === "demo" && <DemoMode />}

      {page === "gap" && <GapAnalysis readiness={readiness} />}

      {page === "analytics" && <FacultyAnalytics />}

      {page === "ibm" && <IBMShowcase />}
    </div>
  );
}

export default App;
