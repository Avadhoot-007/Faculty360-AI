import { useState } from "react";

const documentTypes = [
  "CV",
  "Publications",
  "Certificates",
  "Patents",
  "Projects & Grants",
  "Awards",
];

export default function DocumentCenter() {
  const [uploads, setUploads] = useState([]);

  const handleUpload = (event, category) => {
    const files = Array.from(event.target.files);

    const uploaded = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: (file.size / 1024).toFixed(1),
      category,
      status: "Uploaded",
    }));

    setUploads((prev) => [...prev, ...uploaded]);
  };

  return (
    <div className="panel">
      <h2>Document Upload Center</h2>

      <div className="upload-grid">
        {documentTypes.map((type) => (
          <label key={type} className="upload-card">
            <h4>{type}</h4>

            <span>Choose Files</span>

            <input
              type="file"
              multiple
              hidden
              onChange={(e) => handleUpload(e, type)}
            />
          </label>
        ))}
      </div>

      <div className="upload-table">
        <h3>Uploaded Documents</h3>

        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>Category</th>
              <th>Size (KB)</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {uploads.map((file) => (
              <tr key={file.id}>
                <td>{file.name}</td>
                <td>{file.category}</td>
                <td>{file.size}</td>
                <td>{file.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
