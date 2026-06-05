const sectionMap = {
  Identity: "identity",
  Qualifications: "qualifications",
  Teaching: "teaching",
  Publications: "publications",
  "Projects and Grants": "projectsAndGrants",
  "FDPs and Certifications": "fdpsAndCertifications",
  Awards: "awards",
  Patents: "patents",
  "Institutional Contribution": "institutionalContribution",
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
    const key = sectionMap[item.category] ?? "other";
    return {
      ...sections,
      [key]: [...(sections[key] ?? []), item],
    };
  }, {});
}

export function buildFacultyProfile(evidence) {
  const sections = groupEvidenceBySection(evidence);
  const findValue = (category, label) =>
    evidence.find((item) => item.category === category && item.label === label)
      ?.value ?? "";

  return {
    name: findValue("Identity", "Faculty name"),
    designation: findValue("Identity", "Designation"),
    generatedBy:
      "IBM Granite profile synthesis simulated from grounded evidence",
    sections: {
      identity: {
        title: "Academic Identity",
        items: sections.identity ?? [],
      },
      qualifications: {
        title: "Qualifications",
        items: sections.qualifications ?? [],
      },
      teaching: {
        title: "Teaching Expertise",
        items: sections.teaching ?? [],
      },
      publications: {
        title: "Publications",
        items: sections.publications ?? [],
      },
      projectsAndGrants: {
        title: "Projects and Grants",
        items: sections.projectsAndGrants ?? [],
      },
      fdpsAndCertifications: {
        title: "FDPs and Certifications",
        items: sections.fdpsAndCertifications ?? [],
      },
      awards: {
        title: "Awards and Achievements",
        items: sections.awards ?? [],
      },
      patents: {
        title: "Patents",
        items: sections.patents ?? [],
      },
      institutionalContribution: {
        title: "Institutional Contribution",
        items: sections.institutionalContribution ?? [],
        summary:
          "Dr. Ananya Rao contributes to NBA readiness through outcome mapping, AI curriculum development, faculty mentoring, and evidence-backed academic reporting.",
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
      !rule.requiresHighConfidence ||
      matchingItems.some((item) => item.confidence === "high");
    const passed = hasEnoughEvidence && hasRequiredConfidence;

    return {
      id: rule.id,
      label: rule.label,
      weight: rule.weight,
      status: passed ? "Ready" : "Needs evidence",
      evidenceCount: matchingItems.length,
    };
  });

  const score = items.reduce(
    (total, item) => total + (item.status === "Ready" ? item.weight : 0),
    0,
  );

  return { score, items };
}

export function getWorkflowMetrics(documents, profile, readiness) {
  const evidenceItems = Object.values(profile.sections).flatMap(
    (section) => section.items,
  ).length;
  const missingItems = readiness.items.filter(
    (item) => item.status !== "Ready",
  ).length;

  return {
    documents: documents.length,
    evidenceItems,
    profileCompleteness: readiness.score,
    missingItems,
  };
}
