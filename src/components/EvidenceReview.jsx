export default function EvidenceReview({ documents }) {
  const evidence = documents.flatMap(
    (doc) =>
      doc.extractedFacts?.map((fact) => ({
        ...fact,
        document: doc.name,
      })) || [],
  );

  return (
    <div className="panel">
      <h2>AI Evidence Review</h2>

      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Label</th>
            <th>Extracted Value</th>
            <th>Confidence</th>
            <th>Source</th>
          </tr>
        </thead>

        <tbody>
          {evidence.map((item) => (
            <tr key={item.id}>
              <td>{item.category}</td>
              <td>{item.label}</td>
              <td>{item.value}</td>
              <td>{item.confidence}</td>
              <td>{item.document}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
