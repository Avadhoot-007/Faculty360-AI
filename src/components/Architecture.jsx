import { ibmArchitecture } from "../data/facultyDemoData";

export default function Architecture() {
  return (
    <div className="panel">
      <h2>Faculty360 AI Architecture</h2>

      <div className="flow-container">
        {ibmArchitecture.map((step, index) => (
          <div key={index} className="flow-step">
            <div className="flow-box">{step}</div>

            {index !== ibmArchitecture.length - 1 && (
              <div className="flow-arrow">↓</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
