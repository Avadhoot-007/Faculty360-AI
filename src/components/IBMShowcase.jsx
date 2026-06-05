const technologies = [
  {
    title: "IBM Granite",
    description:
      "Generates structured faculty profiles from extracted evidence.",
  },
  {
    title: "Docling",
    description:
      "Processes CVs, publications, certificates, and accreditation documents.",
  },
  {
    title: "RAG Pipeline",
    description: "Retrieves grounded faculty evidence from uploaded records.",
  },
  {
    title: "watsonx.ai",
    description: "Provides AI inference and profile synthesis capabilities.",
  },
  {
    title: "IBM Cloud",
    description: "Hosts Faculty360 AI services and workflows.",
  },
  {
    title: "watsonx Orchestrate",
    description:
      "Automates reminders, document requests, and review workflows.",
  },
];

export default function IBMShowcase() {
  return (
    <div className="panel">
      <h2>IBM Technology Stack</h2>

      <div className="ibm-grid">
        {technologies.map((tech) => (
          <div key={tech.title} className="ibm-card">
            <h3>{tech.title}</h3>

            <p>{tech.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
