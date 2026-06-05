import { useState } from "react";

export default function DemoMode() {
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState("");

  const runDemo = async () => {
    setRunning(true);

    const steps = [
      "Uploading Faculty Documents...",
      "Running Docling Extraction...",
      "Building RAG Knowledge Base...",
      "IBM Granite Processing...",
      "Generating Faculty Profile...",
      "Calculating NBA / NAAC Readiness...",
      "Export Package Generated Successfully",
    ];

    for (const currentStep of steps) {
      setStep(currentStep);
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    setRunning(false);
  };

  return (
    <div className="panel">
      <h2>AI Processing Demo</h2>

      <p>Simulate complete Faculty360 AI workflow.</p>

      <button className="demo-btn" onClick={runDemo} disabled={running}>
        {running ? "Processing..." : "Run AI Demo"}
      </button>

      {step && <div className="demo-status">{step}</div>}
    </div>
  );
}
