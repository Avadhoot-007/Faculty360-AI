export default function GapAnalysis({ readiness }) {
  const gaps = readiness.items.filter((item) => item.status !== "Ready");

  return (
    <div className="panel">
      <h2>Accreditation Gap Analysis</h2>

      <p>Missing evidence and accreditation readiness gaps.</p>

      {gaps.length === 0 ? (
        <div className="gap-success">
          All accreditation requirements satisfied.
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Requirement</th>
              <th>Status</th>
              <th>Evidence Count</th>
            </tr>
          </thead>

          <tbody>
            {gaps.map((gap) => (
              <tr key={gap.id}>
                <td>{gap.label}</td>

                <td>
                  <span className="gap-tag">Missing</span>
                </td>

                <td>{gap.evidenceCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
