import React from "react";

export default function FacultyProfile({ profile }) {
  const sections = Object.values(profile.sections);

  return (
    <div className="profile-page">
      <div className="profile-header panel">
        <h2>{profile.name}</h2>

        <p>{profile.designation}</p>

        <div className="profile-badge">IBM Granite Generated Profile</div>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="panel profile-section">
          <h3>{section.title}</h3>

          {section.summary && <p>{section.summary}</p>}

          {section.items?.length > 0 ? (
            <div className="profile-items">
              {section.items.map((item) => (
                <div key={item.id} className="profile-item">
                  <div>
                    <strong>{item.label}</strong>
                  </div>

                  <div>{item.value}</div>

                  <span className={`confidence confidence-${item.confidence}`}>
                    {item.confidence}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p>No evidence found.</p>
          )}
        </div>
      ))}
    </div>
  );
}
