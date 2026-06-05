import { facultyDocuments } from "../data/facultyDemoData";

export default function FacultyAnalytics() {
  const evidence = facultyDocuments.flatMap((doc) => doc.extractedFacts || []);

  const stats = {
    publications: evidence.filter((e) => e.category === "Publications").length,

    patents: evidence.filter((e) => e.category === "Patents").length,

    awards: evidence.filter((e) => e.category === "Awards").length,

    fdps: evidence.filter((e) => e.category === "FDPs and Certifications")
      .length,

    grants: evidence.filter((e) => e.category === "Projects and Grants").length,
  };

  return (
    <div className="analytics-grid">
      <div className="analytics-card">
        <h2>{stats.publications}</h2>
        <p>Publications</p>
      </div>

      <div className="analytics-card">
        <h2>{stats.patents}</h2>
        <p>Patents</p>
      </div>

      <div className="analytics-card">
        <h2>{stats.awards}</h2>
        <p>Awards</p>
      </div>

      <div className="analytics-card">
        <h2>{stats.fdps}</h2>
        <p>FDPs</p>
      </div>

      <div className="analytics-card">
        <h2>{stats.grants}</h2>
        <p>Projects / Grants</p>
      </div>
    </div>
  );
}
