# Faculty360 AI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished Vite React proof of concept that turns sample faculty evidence into an accreditation-ready digital profile with an explicit IBM Granite, Docling, RAG, and watsonx Orchestrate story.

**Architecture:** The app is a frontend-first demo with deterministic local data and service functions that simulate the Docling extraction and IBM Granite normalization pipeline. The UI presents a single guided workflow: dashboard, document intake, extraction review, profile builder, accreditation readiness, and export preview.

**Tech Stack:** Vite, React, JavaScript, Vitest, Testing Library, CSS, lucide-react.

---

## File Structure

- `package.json`: project scripts and dependencies.
- `index.html`: Vite HTML entry.
- `vite.config.js`: Vite and Vitest configuration.
- `src/main.jsx`: React entry point.
- `src/App.jsx`: top-level app shell, tab navigation, and workflow rendering.
- `src/App.css`: full visual system, responsive layout, and component styling.
- `src/data/facultyDemoData.js`: sample faculty documents, profile schema, IBM architecture nodes, and readiness rules.
- `src/services/facultyAiPipeline.js`: pure functions that simulate Docling extraction, Granite normalization, RAG grounding, profile generation, and readiness scoring.
- `src/services/facultyAiPipeline.test.js`: unit tests for the pure service functions.
- `src/App.test.jsx`: smoke test that proves the main workflow renders.
- `src/test/setup.js`: Testing Library cleanup setup.
- `docs/superpowers/specs/2026-06-05-faculty360-ai-design.md`: existing approved spec, read-only reference for this implementation.

---

### Task 1: Project Scaffold And Test Harness

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.js`
- Create: `src/main.jsx`
- Create: `src/test/setup.js`
- Create: `src/App.jsx`
- Create: `src/App.css`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Create the package manifest**

Create `package.json`:

```json
{
  "name": "faculty360-ai",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/user-event": "^14.5.0",
    "jsdom": "^25.0.0",
    "vitest": "^3.0.0"
  }
}
```

- [ ] **Step 2: Create the Vite entry files**

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Faculty360 AI</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Create `vite.config.js`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
  },
});
```

Create `src/main.jsx`:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Create `src/test/setup.js`:

```js
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 3: Write the failing app smoke test**

Create `src/App.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the Faculty360 AI workflow shell', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /Faculty360 AI/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Dashboard/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Documents/i })).toBeInTheDocument();
  expect(screen.getByText(/IBM Granite/i)).toBeInTheDocument();
});
```

- [ ] **Step 4: Create minimal app files to satisfy the smoke test**

Create `src/App.jsx`:

```jsx
export default function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">IBM SkillsBuild AICTE 2026</p>
        <h1>Faculty360 AI</h1>
        <p>
          Accreditation-ready faculty profiles powered by Docling extraction,
          IBM Granite reasoning, and RAG-grounded profile generation.
        </p>
      </section>
      <nav className="tabs" aria-label="Faculty360 AI workflow">
        <button type="button">Dashboard</button>
        <button type="button">Documents</button>
      </nav>
    </main>
  );
}
```

Create `src/App.css`:

```css
:root {
  color: #17202a;
  background: #f7f8fb;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background: #f7f8fb;
}

button {
  font: inherit;
}

.app-shell {
  min-height: 100vh;
  padding: 32px;
}

.hero {
  max-width: 880px;
}

.eyebrow {
  color: #2b6cb0;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
}

h1 {
  margin: 8px 0;
  font-size: 3rem;
  line-height: 1;
}

.tabs {
  display: flex;
  gap: 8px;
  margin-top: 24px;
}

.tabs button {
  border: 1px solid #cfd8e3;
  border-radius: 8px;
  background: #ffffff;
  color: #17202a;
  padding: 10px 14px;
  cursor: pointer;
}
```

- [ ] **Step 5: Install dependencies**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

- [ ] **Step 6: Run the smoke test**

Run: `npm test`

Expected: PASS for `src/App.test.jsx`.

- [ ] **Step 7: Commit the scaffold**

Run:

```bash
git add package.json package-lock.json index.html vite.config.js src
git commit -m "feat: scaffold Faculty360 AI app"
```

Expected: commit succeeds.

---

### Task 2: Demo Data And AI Pipeline

**Files:**
- Create: `src/data/facultyDemoData.js`
- Create: `src/services/facultyAiPipeline.js`
- Test: `src/services/facultyAiPipeline.test.js`

- [ ] **Step 1: Write failing service tests**

Create `src/services/facultyAiPipeline.test.js`:

```js
import { describe, expect, test } from 'vitest';
import { facultyDocuments, readinessRules } from '../data/facultyDemoData.js';
import {
  buildFacultyProfile,
  calculateReadiness,
  extractEvidence,
  getWorkflowMetrics,
} from './facultyAiPipeline.js';

describe('faculty AI pipeline', () => {
  test('extracts source-grounded evidence from sample documents', () => {
    const evidence = extractEvidence(facultyDocuments);

    expect(evidence).toHaveLength(15);
    expect(evidence[0]).toMatchObject({
      category: 'Identity',
      sourceId: 'cv-001',
      confidence: 'high',
    });
    expect(evidence.some((item) => item.category === 'Publications')).toBe(true);
  });

  test('builds a faculty profile from extracted evidence', () => {
    const profile = buildFacultyProfile(extractEvidence(facultyDocuments));

    expect(profile.name).toBe('Dr. Ananya Rao');
    expect(profile.designation).toBe('Associate Professor, Computer Science');
    expect(profile.sections.publications.items).toHaveLength(4);
    expect(profile.sections.institutionalContribution.summary).toContain('NBA');
  });

  test('calculates accreditation readiness using fixed rules', () => {
    const profile = buildFacultyProfile(extractEvidence(facultyDocuments));
    const readiness = calculateReadiness(profile, readinessRules);

    expect(readiness.score).toBe(86);
    expect(readiness.items).toHaveLength(7);
    expect(readiness.items.some((item) => item.status === 'Needs evidence')).toBe(true);
  });

  test('returns dashboard metrics for the workflow', () => {
    const profile = buildFacultyProfile(extractEvidence(facultyDocuments));
    const readiness = calculateReadiness(profile, readinessRules);
    const metrics = getWorkflowMetrics(facultyDocuments, profile, readiness);

    expect(metrics.documents).toBe(4);
    expect(metrics.evidenceItems).toBe(15);
    expect(metrics.profileCompleteness).toBe(86);
    expect(metrics.missingItems).toBe(1);
  });
});
```

- [ ] **Step 2: Create sample data**

Create `src/data/facultyDemoData.js` with this content:

```js
export const facultyDocuments = [
  {
    id: 'cv-001',
    name: 'Faculty CV - Dr. Ananya Rao',
    type: 'CV',
    status: 'Extracted',
    source: 'Uploaded CV',
    summary: 'Career history, qualifications, teaching areas, and institutional roles.',
    extractedFacts: [
      {
        id: 'id-001',
        category: 'Identity',
        label: 'Faculty name',
        value: 'Dr. Ananya Rao',
        confidence: 'high',
      },
      {
        id: 'id-002',
        category: 'Identity',
        label: 'Designation',
        value: 'Associate Professor, Computer Science',
        confidence: 'high',
      },
      {
        id: 'qual-001',
        category: 'Qualifications',
        label: 'Highest qualification',
        value: 'Ph.D. in Computer Science, 2017',
        confidence: 'high',
      },
      {
        id: 'teach-001',
        category: 'Teaching',
        label: 'Teaching areas',
        value: 'Artificial Intelligence, Data Mining, Cloud Computing',
        confidence: 'high',
      },
      {
        id: 'inst-001',
        category: 'Institutional Contribution',
        label: 'Accreditation role',
        value: 'NBA criteria coordinator for program outcome mapping',
        confidence: 'medium',
      },
    ],
  },
  {
    id: 'pub-001',
    name: 'Publication List 2021-2025',
    type: 'Publications',
    status: 'Extracted',
    source: 'Publication spreadsheet',
    summary: 'Journal papers, conference papers, citations, and indexed publications.',
    extractedFacts: [
      {
        id: 'pub-101',
        category: 'Publications',
        label: 'Journal paper',
        value: 'Explainable AI for Early Student Risk Detection, 2025',
        confidence: 'high',
      },
      {
        id: 'pub-102',
        category: 'Publications',
        label: 'Conference paper',
        value: 'RAG Pipelines for Outcome-Based Education Analytics, 2024',
        confidence: 'high',
      },
      {
        id: 'pub-103',
        category: 'Publications',
        label: 'Journal paper',
        value: 'Privacy-Aware Faculty Knowledge Graphs, 2023',
        confidence: 'medium',
      },
      {
        id: 'pub-104',
        category: 'Publications',
        label: 'Citation count',
        value: '312 citations across indexed publications',
        confidence: 'medium',
      },
    ],
  },
  {
    id: 'fdp-001',
    name: 'FDP And Certification Evidence',
    type: 'Certificates',
    status: 'Review needed',
    source: 'Certificate bundle',
    summary: 'Faculty development programs, professional certifications, and workshop records.',
    extractedFacts: [
      {
        id: 'fdp-101',
        category: 'FDPs and Certifications',
        label: 'FDP',
        value: 'AI for Educators Faculty Development Program, 2024',
        confidence: 'high',
      },
      {
        id: 'fdp-102',
        category: 'FDPs and Certifications',
        label: 'Certification',
        value: 'IBM SkillsBuild Artificial Intelligence Fundamentals',
        confidence: 'high',
      },
      {
        id: 'fdp-103',
        category: 'FDPs and Certifications',
        label: 'Workshop',
        value: 'Cloud-native Application Design Workshop, 2023',
        confidence: 'medium',
      },
    ],
  },
  {
    id: 'ach-001',
    name: 'Projects, Grants, Awards Evidence',
    type: 'Achievements',
    status: 'Extracted',
    source: 'Department records',
    summary: 'Funded projects, student mentoring, patents, and awards.',
    extractedFacts: [
      {
        id: 'grant-101',
        category: 'Projects and Grants',
        label: 'Minor research grant',
        value: 'AI-enabled learning analytics grant, INR 4.5 lakh, 2024',
        confidence: 'high',
      },
      {
        id: 'award-101',
        category: 'Awards',
        label: 'Award',
        value: 'Best Faculty Mentor Award, 2023',
        confidence: 'high',
      },
      {
        id: 'pat-101',
        category: 'Patents',
        label: 'Patent filing',
        value: 'Adaptive Course Recommendation Method, provisional filing, 2022',
        confidence: 'low',
      },
    ],
  },
];

export const readinessRules = [
  { id: 'identity', label: 'Basic identity verified', weight: 12, category: 'Identity', requiredCount: 2 },
  { id: 'qualification', label: 'Qualification evidence complete', weight: 14, category: 'Qualifications', requiredCount: 1 },
  { id: 'teaching', label: 'Teaching expertise captured', weight: 12, category: 'Teaching', requiredCount: 1 },
  { id: 'publication', label: 'Publication record available', weight: 18, category: 'Publications', requiredCount: 3 },
  { id: 'fdp', label: 'FDP and certification evidence available', weight: 14, category: 'FDPs and Certifications', requiredCount: 2 },
  { id: 'grant', label: 'Projects, grants, or awards mapped', weight: 16, category: 'Projects and Grants', requiredCount: 1 },
  { id: 'patent', label: 'Patent evidence reviewed', weight: 14, category: 'Patents', requiredCount: 1, requiresHighConfidence: true },
];

export const ibmArchitecture = [
  'Faculty evidence documents',
  'Docling document extraction',
  'RAG evidence index',
  'watsonx.ai IBM Granite model',
  'Faculty profile schema',
  'Human review and export',
  'watsonx Orchestrate reminders',
];
```

- [ ] **Step 3: Implement pure pipeline functions**

Create `src/services/facultyAiPipeline.js`:

```js
const sectionMap = {
  Identity: 'identity',
  Qualifications: 'qualifications',
  Teaching: 'teaching',
  Publications: 'publications',
  'Projects and Grants': 'projectsAndGrants',
  'FDPs and Certifications': 'fdpsAndCertifications',
  Awards: 'awards',
  Patents: 'patents',
  'Institutional Contribution': 'institutionalContribution',
};

export function extractEvidence(documents) {
  return documents.flatMap((document) =>
    document.extractedFacts.map((fact) => ({
      ...fact,
      sourceId: document.id,
      sourceName: document.name,
      sourceType: document.type,
    })),
  );
}

export function groupEvidenceBySection(evidence) {
  return evidence.reduce((sections, item) => {
    const key = sectionMap[item.category] ?? 'other';
    return {
      ...sections,
      [key]: [...(sections[key] ?? []), item],
    };
  }, {});
}

export function buildFacultyProfile(evidence) {
  const sections = groupEvidenceBySection(evidence);
  const findValue = (category, label) =>
    evidence.find((item) => item.category === category && item.label === label)?.value ?? '';

  return {
    name: findValue('Identity', 'Faculty name'),
    designation: findValue('Identity', 'Designation'),
    generatedBy: 'IBM Granite profile synthesis simulated from grounded evidence',
    sections: {
      identity: {
        title: 'Academic Identity',
        items: sections.identity ?? [],
      },
      qualifications: {
        title: 'Qualifications',
        items: sections.qualifications ?? [],
      },
      teaching: {
        title: 'Teaching Expertise',
        items: sections.teaching ?? [],
      },
      publications: {
        title: 'Publications',
        items: sections.publications ?? [],
      },
      projectsAndGrants: {
        title: 'Projects and Grants',
        items: sections.projectsAndGrants ?? [],
      },
      fdpsAndCertifications: {
        title: 'FDPs and Certifications',
        items: sections.fdpsAndCertifications ?? [],
      },
      awards: {
        title: 'Awards and Achievements',
        items: sections.awards ?? [],
      },
      patents: {
        title: 'Patents',
        items: sections.patents ?? [],
      },
      institutionalContribution: {
        title: 'Institutional Contribution',
        items: sections.institutionalContribution ?? [],
        summary:
          'Dr. Ananya Rao contributes to NBA readiness through outcome mapping, AI curriculum development, faculty mentoring, and evidence-backed academic reporting.',
      },
    },
  };
}

export function calculateReadiness(profile, rules) {
  const items = rules.map((rule) => {
    const matchingItems = Object.values(profile.sections)
      .flatMap((section) => section.items)
      .filter((item) => item.category === rule.category);
    const hasEnoughEvidence = matchingItems.length >= rule.requiredCount;
    const hasRequiredConfidence =
      !rule.requiresHighConfidence || matchingItems.some((item) => item.confidence === 'high');
    const passed = hasEnoughEvidence && hasRequiredConfidence;

    return {
      id: rule.id,
      label: rule.label,
      weight: rule.weight,
      status: passed ? 'Ready' : 'Needs evidence',
      evidenceCount: matchingItems.length,
    };
  });

  const score = items.reduce((total, item) => total + (item.status === 'Ready' ? item.weight : 0), 0);

  return { score, items };
}

export function getWorkflowMetrics(documents, profile, readiness) {
  const evidenceItems = Object.values(profile.sections).flatMap((section) => section.items).length;
  const missingItems = readiness.items.filter((item) => item.status !== 'Ready').length;

  return {
    documents: documents.length,
    evidenceItems,
    profileCompleteness: readiness.score,
    missingItems,
  };
}
```

- [ ] **Step 4: Run the service tests**

Run: `npm test -- src/services/facultyAiPipeline.test.js`

Expected: PASS for all four service tests.

- [ ] **Step 5: Commit the pipeline**

Run:

```bash
git add src/data/facultyDemoData.js src/services/facultyAiPipeline.js src/services/facultyAiPipeline.test.js
git commit -m "feat: add faculty AI demo pipeline"
```

Expected: commit succeeds.

---

### Task 3: Guided Workflow UI

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.css`
- Modify: `src/App.test.jsx`

- [ ] **Step 1: Expand the app smoke test**

Replace `src/App.test.jsx` with:

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

test('renders the full Faculty360 AI workflow', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByRole('heading', { name: /Faculty360 AI/i })).toBeInTheDocument();
  expect(screen.getByText(/86%/)).toBeInTheDocument();
  expect(screen.getByText(/Docling/i)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /Documents/i }));
  expect(screen.getByText(/Faculty CV - Dr. Ananya Rao/i)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /Extraction/i }));
  expect(screen.getByText(/Explainable AI for Early Student Risk Detection/i)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /Profile/i }));
  expect(screen.getByText(/Associate Professor, Computer Science/i)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /Readiness/i }));
  expect(screen.getByText(/Patent evidence reviewed/i)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /Export/i }));
  expect(screen.getByText(/Accreditation-Ready Faculty Profile/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Implement the guided workflow**

Replace `src/App.jsx` with:

```jsx
import { useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  ClipboardList,
  Database,
  FileSearch,
  FileText,
  LayoutDashboard,
  Network,
  Sparkles,
} from 'lucide-react';
import { facultyDocuments, ibmArchitecture, readinessRules } from './data/facultyDemoData.js';
import {
  buildFacultyProfile,
  calculateReadiness,
  extractEvidence,
  getWorkflowMetrics,
} from './services/facultyAiPipeline.js';
import './App.css';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'extraction', label: 'Extraction', icon: FileSearch },
  { id: 'profile', label: 'Profile', icon: BookOpenCheck },
  { id: 'readiness', label: 'Readiness', icon: ClipboardList },
  { id: 'export', label: 'Export', icon: BadgeCheck },
];

const sectionOrder = [
  'identity',
  'qualifications',
  'teaching',
  'publications',
  'projectsAndGrants',
  'fdpsAndCertifications',
  'awards',
  'patents',
  'institutionalContribution',
];

function ConfidenceBadge({ value }) {
  return <span className={`confidence confidence-${value}`}>{value}</span>;
}

function Metric({ label, value, icon: Icon }) {
  return (
    <article className="metric">
      <Icon size={20} aria-hidden="true" />
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function Dashboard({ metrics, readiness }) {
  return (
    <section className="view-grid">
      <div className="panel primary-panel">
        <p className="section-kicker">Fast demo path</p>
        <h2>From scattered faculty evidence to one verified digital profile</h2>
        <p>
          Faculty360 AI demonstrates how Docling, RAG, and IBM Granite can convert CVs,
          publication lists, certificates, and achievement records into an accreditation-ready
          faculty profile with human review.
        </p>
        <div className="metrics-row">
          <Metric label="Profile completeness" value={`${metrics.profileCompleteness}%`} icon={BadgeCheck} />
          <Metric label="Evidence items" value={metrics.evidenceItems} icon={Database} />
          <Metric label="Documents" value={metrics.documents} icon={FileText} />
          <Metric label="Review gaps" value={metrics.missingItems} icon={ClipboardList} />
        </div>
      </div>

      <div className="panel">
        <p className="section-kicker">IBM AI architecture</p>
        <div className="architecture-flow">
          {ibmArchitecture.map((node, index) => (
            <div className="architecture-node" key={node}>
              <span>{index + 1}</span>
              <p>{node}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <p className="section-kicker">Responsible AI</p>
        <ul className="check-list">
          <li>Human approval before final export</li>
          <li>Evidence-linked generated claims</li>
          <li>Confidence labels for extracted facts</li>
          <li>Privacy-first handling of faculty documents</li>
        </ul>
      </div>

      <div className="panel readiness-panel">
        <p className="section-kicker">Accreditation readiness</p>
        <div className="readiness-ring">{readiness.score}%</div>
        <p>Ready for a department coordinator review with one evidence gap highlighted.</p>
      </div>
    </section>
  );
}

function Documents() {
  return (
    <section className="document-grid">
      {facultyDocuments.map((document) => (
        <article className="document-card" key={document.id}>
          <div className="document-icon">
            <FileText size={22} aria-hidden="true" />
          </div>
          <div>
            <p className="section-kicker">{document.type}</p>
            <h2>{document.name}</h2>
            <p>{document.summary}</p>
            <div className="card-meta">
              <span>{document.source}</span>
              <span>{document.status}</span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function Extraction({ evidence }) {
  return (
    <section className="evidence-list">
      {evidence.map((item) => (
        <article className="evidence-row" key={item.id}>
          <div>
            <p className="section-kicker">{item.category}</p>
            <h2>{item.value}</h2>
            <span>{item.label} from {item.sourceName}</span>
          </div>
          <ConfidenceBadge value={item.confidence} />
        </article>
      ))}
    </section>
  );
}

function Profile({ profile }) {
  return (
    <section className="profile-layout">
      <aside className="profile-summary">
        <Award size={28} aria-hidden="true" />
        <h2>{profile.name}</h2>
        <p>{profile.designation}</p>
        <span>{profile.generatedBy}</span>
      </aside>
      <div className="profile-sections">
        {sectionOrder.map((key) => {
          const section = profile.sections[key];
          if (!section || (section.items.length === 0 && !section.summary)) {
            return null;
          }
          return (
            <article className="profile-section" key={key}>
              <h3>{section.title}</h3>
              {section.summary && <p className="summary-copy">{section.summary}</p>}
              <ul>
                {section.items.map((item) => (
                  <li key={item.id}>{item.value}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Readiness({ readiness }) {
  return (
    <section className="readiness-list">
      {readiness.items.map((item) => (
        <article className="readiness-item" key={item.id}>
          <div>
            <h2>{item.label}</h2>
            <p>{item.evidenceCount} linked evidence item(s), {item.weight} point weight</p>
          </div>
          <span className={item.status === 'Ready' ? 'status-ready' : 'status-warning'}>
            {item.status}
          </span>
        </article>
      ))}
    </section>
  );
}

function ExportPreview({ profile, readiness }) {
  return (
    <section className="export-preview">
      <div className="report-page">
        <p className="section-kicker">Faculty360 AI generated report</p>
        <h2>Accreditation-Ready Faculty Profile</h2>
        <h3>{profile.name}</h3>
        <p>{profile.designation}</p>
        <div className="report-band">
          <span>Readiness score</span>
          <strong>{readiness.score}%</strong>
        </div>
        <p>
          This profile was generated from source-grounded evidence and is ready for faculty
          review before institutional submission.
        </p>
        <h4>Institutional contribution</h4>
        <p>{profile.sections.institutionalContribution.summary}</p>
      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const evidence = useMemo(() => extractEvidence(facultyDocuments), []);
  const profile = useMemo(() => buildFacultyProfile(evidence), [evidence]);
  const readiness = useMemo(() => calculateReadiness(profile, readinessRules), [profile]);
  const metrics = useMemo(
    () => getWorkflowMetrics(facultyDocuments, profile, readiness),
    [profile, readiness],
  );

  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const ActiveIcon = active.icon;

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">IBM SkillsBuild AICTE 2026 - Problem Statement 30</p>
          <h1>Faculty360 AI</h1>
          <p>
            A RAG-based faculty digital profile builder that transforms scattered academic
            evidence into standardized, reviewable, accreditation-ready profiles.
          </p>
        </div>
        <div className="hero-badge">
          <Brain size={26} aria-hidden="true" />
          <span>IBM Granite + Docling</span>
        </div>
      </section>

      <nav className="tabs" aria-label="Faculty360 AI workflow">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              className={tab.id === activeTab ? 'active' : ''}
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={18} aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <section className="view-heading">
        <ActiveIcon size={22} aria-hidden="true" />
        <h2>{active.label}</h2>
      </section>

      {activeTab === 'dashboard' && <Dashboard metrics={metrics} readiness={readiness} />}
      {activeTab === 'documents' && <Documents />}
      {activeTab === 'extraction' && <Extraction evidence={evidence} />}
      {activeTab === 'profile' && <Profile profile={profile} />}
      {activeTab === 'readiness' && <Readiness readiness={readiness} />}
      {activeTab === 'export' && <ExportPreview profile={profile} readiness={readiness} />}

      <footer className="demo-footer">
        <Sparkles size={16} aria-hidden="true" />
        <span>Proof of concept with simulated IBM AI services for a 2-3 minute demo.</span>
        <Network size={16} aria-hidden="true" />
      </footer>
    </main>
  );
}
```

- [ ] **Step 3: Run the workflow test**

Run: `npm test -- src/App.test.jsx`

Expected: PASS for the expanded workflow test.

- [ ] **Step 4: Commit the workflow UI**

Run:

```bash
git add src/App.jsx src/App.test.jsx
git commit -m "feat: add Faculty360 guided workflow"
```

Expected: commit succeeds.

---

### Task 4: Visual System And Responsive Polish

**Files:**
- Modify: `src/App.css`

- [ ] **Step 1: Replace CSS with the complete visual system**

Replace `src/App.css` with:

```css
:root {
  color: #17202a;
  background: #f6f8fb;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background:
    linear-gradient(180deg, rgba(240, 246, 255, 0.85), rgba(246, 248, 251, 0.95)),
    #f6f8fb;
}

button {
  font: inherit;
}

.app-shell {
  width: min(1180px, calc(100% - 32px));
  min-height: 100vh;
  margin: 0 auto;
  padding: 28px 0;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px;
  align-items: end;
  padding: 28px 0 18px;
}

.hero h1 {
  margin: 8px 0 12px;
  color: #101828;
  font-size: clamp(2.6rem, 5vw, 5.4rem);
  line-height: 0.95;
}

.hero p {
  max-width: 780px;
  margin: 0;
  color: #475467;
  font-size: 1.08rem;
  line-height: 1.6;
}

.eyebrow,
.section-kicker {
  margin: 0 0 8px;
  color: #2162a1;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  border: 1px solid #c8d7ea;
  border-radius: 8px;
  background: #ffffff;
  color: #184e77;
  padding: 12px 14px;
  font-weight: 800;
  white-space: nowrap;
}

.tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 10px 0 14px;
}

.tabs button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 118px;
  min-height: 42px;
  border: 1px solid #d0d8e5;
  border-radius: 8px;
  background: #ffffff;
  color: #344054;
  cursor: pointer;
}

.tabs button.active {
  border-color: #1f6feb;
  background: #eaf2ff;
  color: #184eaa;
  font-weight: 800;
}

.view-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0 16px;
}

.view-heading h2 {
  margin: 0;
  color: #101828;
  font-size: 1.35rem;
}

.view-grid,
.document-grid,
.profile-layout,
.readiness-list,
.export-preview,
.evidence-list {
  display: grid;
  gap: 16px;
}

.view-grid {
  grid-template-columns: 1.4fr 1fr;
}

.panel,
.document-card,
.evidence-row,
.profile-summary,
.profile-section,
.readiness-item,
.report-page {
  border: 1px solid #dce4ef;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 48px rgba(16, 24, 40, 0.08);
}

.panel {
  padding: 22px;
}

.primary-panel {
  min-height: 320px;
}

.primary-panel h2,
.document-card h2,
.evidence-row h2,
.readiness-item h2 {
  margin: 0 0 10px;
  color: #101828;
  font-size: 1.2rem;
}

.primary-panel p,
.panel p,
.document-card p,
.evidence-row span,
.readiness-item p,
.report-page p {
  color: #526175;
  line-height: 1.6;
}

.metrics-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: 24px;
}

.metric {
  display: grid;
  gap: 8px;
  min-height: 120px;
  border: 1px solid #e4e9f2;
  border-radius: 8px;
  background: #f9fbff;
  padding: 14px;
}

.metric strong {
  color: #101828;
  font-size: 1.7rem;
}

.metric span {
  color: #667085;
  font-size: 0.9rem;
}

.architecture-flow {
  display: grid;
  gap: 8px;
}

.architecture-node {
  display: grid;
  grid-template-columns: 34px 1fr;
  gap: 10px;
  align-items: center;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fbfcff;
  padding: 10px;
}

.architecture-node span {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 999px;
  background: #184eaa;
  color: #ffffff;
  font-weight: 800;
}

.architecture-node p {
  margin: 0;
}

.check-list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.check-list li {
  position: relative;
  padding-left: 24px;
  color: #344054;
}

.check-list li::before {
  position: absolute;
  left: 0;
  color: #14866d;
  content: "+";
  font-weight: 900;
}

.readiness-panel {
  display: grid;
  align-content: center;
}

.readiness-ring {
  display: grid;
  width: 118px;
  height: 118px;
  place-items: center;
  border: 12px solid #1f6feb;
  border-radius: 999px;
  color: #101828;
  font-size: 1.9rem;
  font-weight: 900;
}

.document-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.document-card {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 14px;
  padding: 18px;
}

.document-icon {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 8px;
  background: #eaf2ff;
  color: #184eaa;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.card-meta span,
.confidence,
.status-ready,
.status-warning {
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 0.78rem;
  font-weight: 800;
}

.card-meta span {
  background: #eef2f6;
  color: #475467;
}

.evidence-row,
.readiness-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px;
}

.confidence-high,
.status-ready {
  background: #e7f8f2;
  color: #087357;
}

.confidence-medium {
  background: #fff5df;
  color: #966500;
}

.confidence-low,
.status-warning {
  background: #ffedea;
  color: #b42318;
}

.profile-layout {
  grid-template-columns: 310px 1fr;
  align-items: start;
}

.profile-summary {
  position: sticky;
  top: 20px;
  display: grid;
  gap: 10px;
  padding: 22px;
}

.profile-summary h2 {
  margin: 0;
  font-size: 1.55rem;
}

.profile-summary p,
.profile-summary span {
  margin: 0;
  color: #526175;
  line-height: 1.5;
}

.profile-sections {
  display: grid;
  gap: 12px;
}

.profile-section {
  padding: 18px;
}

.profile-section h3,
.report-page h3,
.report-page h4 {
  margin: 0 0 10px;
  color: #101828;
}

.profile-section ul {
  display: grid;
  gap: 8px;
  margin: 0;
  padding-left: 18px;
  color: #475467;
}

.summary-copy {
  margin-top: 0;
}

.export-preview {
  justify-items: center;
}

.report-page {
  width: min(760px, 100%);
  min-height: 620px;
  padding: 38px;
}

.report-page h2 {
  margin: 0 0 24px;
  color: #101828;
  font-size: 2rem;
}

.report-band {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 24px 0;
  border: 1px solid #c8d7ea;
  border-radius: 8px;
  background: #f6f9ff;
  padding: 18px;
}

.report-band strong {
  color: #184eaa;
  font-size: 2rem;
}

.demo-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;
  color: #667085;
  font-size: 0.9rem;
}

@media (max-width: 860px) {
  .app-shell {
    width: min(100% - 20px, 1180px);
    padding: 16px 0;
  }

  .hero,
  .view-grid,
  .document-grid,
  .profile-layout {
    grid-template-columns: 1fr;
  }

  .hero-badge {
    justify-self: start;
  }

  .metrics-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .profile-summary {
    position: static;
  }
}

@media (max-width: 560px) {
  .hero h1 {
    font-size: 2.55rem;
  }

  .metrics-row {
    grid-template-columns: 1fr;
  }

  .evidence-row,
  .readiness-item {
    align-items: flex-start;
    flex-direction: column;
  }

  .report-page {
    padding: 22px;
  }
}
```

- [ ] **Step 2: Run tests after visual changes**

Run: `npm test`

Expected: PASS for all tests.

- [ ] **Step 3: Build the app**

Run: `npm run build`

Expected: Vite build succeeds and creates `dist`.

- [ ] **Step 4: Commit the visual polish**

Run:

```bash
git add src/App.css
git commit -m "style: polish Faculty360 demo UI"
```

Expected: commit succeeds.

---

### Task 5: Browser Verification And Final Adjustments

**Files:**
- Modify: `src/App.jsx` only if browser verification reveals copy or layout issues.
- Modify: `src/App.css` only if browser verification reveals responsive layout issues.

- [ ] **Step 1: Start the dev server**

Run: `npm run dev -- --port 5173`

Expected: Vite serves the app at `http://127.0.0.1:5173/`.

- [ ] **Step 2: Open desktop viewport in the in-app browser**

Open: `http://127.0.0.1:5173/`

Expected:

- Hero, tabs, dashboard metrics, IBM architecture, and readiness ring are visible.
- No text overlaps.
- Buttons fit their labels.
- The dominant palette is balanced and professional, not one-note purple, beige, slate, or brown.

- [ ] **Step 3: Click through all workflow tabs**

Click in order:

```text
Dashboard
Documents
Extraction
Profile
Readiness
Export
```

Expected:

- Every tab changes visible content.
- Documents show four sample records.
- Extraction shows source-grounded evidence and confidence labels.
- Profile shows Dr. Ananya Rao and generated sections.
- Readiness shows six ready checks and one evidence gap.
- Export shows the accreditation-ready report preview.

- [ ] **Step 4: Check mobile viewport**

Set viewport around 390px wide and reload.

Expected:

- Tabs scroll horizontally.
- Cards stack into one column.
- Report preview fits within the viewport.
- No visible text overlap or clipped controls.

- [ ] **Step 5: Fix verified browser issues**

Use this exact decision rule:

- If text overlaps, reduce local padding or change the affected grid to one column.
- If a button clips text, increase `min-width` for `.tabs button`.
- If a section feels too tall on mobile, reduce padding inside `.panel`, `.document-card`, or `.report-page`.
- If all checks pass, make no code changes.

- [ ] **Step 6: Re-run verification commands**

Run:

```bash
npm test
npm run build
```

Expected: both commands pass.

- [ ] **Step 7: Commit verified adjustments**

If code changed, run:

```bash
git add src/App.jsx src/App.css
git commit -m "fix: refine Faculty360 responsive demo"
```

If no code changed, run:

```bash
git status --short
```

Expected: working tree is clean except for generated `dist` if it is ignored or untracked.

---

### Task 6: Presentation Support Content

**Files:**
- Create: `docs/demo-script.md`
- Modify: `README.md`

- [ ] **Step 1: Create the demo script**

Create `docs/demo-script.md`:

```markdown
# Faculty360 AI Demo Script

## 2-3 Minute Flow

1. Problem: Faculty members and accreditation teams manually compile academic profiles from scattered CVs, certificates, publication lists, grants, and achievement records.
2. Target users: Faculty, department coordinators, IQAC teams, NBA/NAAC teams, and research cells.
3. Solution: Faculty360 AI extracts evidence, maps it into a standardized faculty profile, flags missing accreditation fields, and generates a reviewable report.
4. IBM technology: Docling extracts document structure, RAG grounds profile generation in evidence and institutional templates, IBM Granite on watsonx.ai normalizes and writes summaries, and watsonx Orchestrate can automate reminders.
5. Demo: Move through Dashboard, Documents, Extraction, Profile, Readiness, and Export.
6. Responsible AI: Human review, confidence labels, source references, privacy, and no unsupported claims.
7. Impact: Faster profile updates, more consistent accreditation records, and better faculty visibility.
```

- [ ] **Step 2: Create the README**

Create `README.md`:

```markdown
# Faculty360 AI

Faculty360 AI is a proof-of-concept faculty digital profile builder for IBM SkillsBuild AICTE 2026 Problem Statement 30.

The demo shows how scattered faculty evidence can become an accreditation-ready profile through a RAG-based workflow using IBM technologies.

## IBM Technology Story

- Docling: extracts structured text from CVs, certificates, publication lists, and achievement records.
- IBM Granite on watsonx.ai: classifies facts, normalizes faculty records, and generates grounded summaries.
- RAG: keeps generated profile content tied to source evidence and institutional templates.
- watsonx Orchestrate: supports automated reminders and profile refresh workflows.

## Run Locally

```bash
npm install
npm run dev -- --port 5173
```

Open `http://127.0.0.1:5173/`.

## Verify

```bash
npm test
npm run build
```

## Demo Path

Use the tabs in order:

1. Dashboard
2. Documents
3. Extraction
4. Profile
5. Readiness
6. Export
```

- [ ] **Step 3: Verify documentation exists**

Run: `Get-ChildItem docs; Get-Content -Raw README.md`

Expected: `docs/demo-script.md` and `README.md` exist and contain the IBM technology story.

- [ ] **Step 4: Commit presentation docs**

Run:

```bash
git add README.md docs/demo-script.md
git commit -m "docs: add Faculty360 demo script"
```

Expected: commit succeeds.

---

## Final Verification

- [ ] Run: `npm test`

Expected: all tests pass.

- [ ] Run: `npm run build`

Expected: production build passes.

- [ ] Run: `git status --short`

Expected: clean working tree, unless `dist` is intentionally untracked and not committed.

- [ ] Open the local app in the browser.

Expected: the full demo path works on desktop and mobile, and the UI clearly communicates the IBM SkillsBuild project story.
