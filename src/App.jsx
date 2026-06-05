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
