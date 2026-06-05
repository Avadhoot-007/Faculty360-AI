export const facultyDocuments = [
  {
    id: "cv-001",
    name: "Faculty CV - Dr. Ananya Rao",
    type: "CV",
    status: "Extracted",
    source: "Uploaded CV",
    summary:
      "Career history, qualifications, teaching areas, and institutional roles.",
    extractedFacts: [
      {
        id: "id-001",
        category: "Identity",
        label: "Faculty name",
        value: "Dr. Ananya Rao",
        confidence: "high",
      },
      {
        id: "id-002",
        category: "Identity",
        label: "Designation",
        value: "Associate Professor, Computer Science",
        confidence: "high",
      },
      {
        id: "qual-001",
        category: "Qualifications",
        label: "Highest qualification",
        value: "Ph.D. in Computer Science, 2017",
        confidence: "high",
      },
      {
        id: "teach-001",
        category: "Teaching",
        label: "Teaching areas",
        value: "Artificial Intelligence, Data Mining, Cloud Computing",
        confidence: "high",
      },
      {
        id: "inst-001",
        category: "Institutional Contribution",
        label: "Accreditation role",
        value: "NBA criteria coordinator for program outcome mapping",
        confidence: "medium",
      },
    ],
  },
  {
    id: "pub-001",
    name: "Publication List 2021-2025",
    type: "Publications",
    status: "Extracted",
    source: "Publication spreadsheet",
    summary:
      "Journal papers, conference papers, citations, and indexed publications.",
    extractedFacts: [
      {
        id: "pub-101",
        category: "Publications",
        label: "Journal paper",
        value: "Explainable AI for Early Student Risk Detection, 2025",
        confidence: "high",
      },
      {
        id: "pub-102",
        category: "Publications",
        label: "Conference paper",
        value: "RAG Pipelines for Outcome-Based Education Analytics, 2024",
        confidence: "high",
      },
      {
        id: "pub-103",
        category: "Publications",
        label: "Journal paper",
        value: "Privacy-Aware Faculty Knowledge Graphs, 2023",
        confidence: "medium",
      },
      {
        id: "pub-104",
        category: "Publications",
        label: "Citation count",
        value: "312 citations across indexed publications",
        confidence: "medium",
      },
    ],
  },
  {
    id: "fdp-001",
    name: "FDP And Certification Evidence",
    type: "Certificates",
    status: "Review needed",
    source: "Certificate bundle",
    summary:
      "Faculty development programs, professional certifications, and workshop records.",
    extractedFacts: [
      {
        id: "fdp-101",
        category: "FDPs and Certifications",
        label: "FDP",
        value: "AI for Educators Faculty Development Program, 2024",
        confidence: "high",
      },
      {
        id: "fdp-102",
        category: "FDPs and Certifications",
        label: "Certification",
        value: "IBM SkillsBuild Artificial Intelligence Fundamentals",
        confidence: "high",
      },
      {
        id: "fdp-103",
        category: "FDPs and Certifications",
        label: "Workshop",
        value: "Cloud-native Application Design Workshop, 2023",
        confidence: "medium",
      },
    ],
  },
  {
    id: "ach-001",
    name: "Projects, Grants, Awards Evidence",
    type: "Achievements",
    status: "Extracted",
    source: "Department records",
    summary: "Funded projects, student mentoring, patents, and awards.",
    extractedFacts: [
      {
        id: "grant-101",
        category: "Projects and Grants",
        label: "Minor research grant",
        value: "AI-enabled learning analytics grant, INR 4.5 lakh, 2024",
        confidence: "high",
      },
      {
        id: "award-101",
        category: "Awards",
        label: "Award",
        value: "Best Faculty Mentor Award, 2023",
        confidence: "high",
      },
      {
        id: "pat-101",
        category: "Patents",
        label: "Patent filing",
        value:
          "Adaptive Course Recommendation Method, provisional filing, 2022",
        confidence: "low",
      },
    ],
  },
];

export const readinessRules = [
  {
    id: "identity",
    label: "Basic identity verified",
    weight: 12,
    category: "Identity",
    requiredCount: 2,
  },
  {
    id: "qualification",
    label: "Qualification evidence complete",
    weight: 14,
    category: "Qualifications",
    requiredCount: 1,
  },
  {
    id: "teaching",
    label: "Teaching expertise captured",
    weight: 12,
    category: "Teaching",
    requiredCount: 1,
  },
  {
    id: "publication",
    label: "Publication record available",
    weight: 18,
    category: "Publications",
    requiredCount: 3,
  },
  {
    id: "fdp",
    label: "FDP and certification evidence available",
    weight: 14,
    category: "FDPs and Certifications",
    requiredCount: 2,
  },
  {
    id: "grant",
    label: "Projects, grants, or awards mapped",
    weight: 16,
    category: "Projects and Grants",
    requiredCount: 1,
  },
  {
    id: "patent",
    label: "Patent evidence reviewed",
    weight: 14,
    category: "Patents",
    requiredCount: 1,
    requiresHighConfidence: true,
  },
];

export const ibmArchitecture = [
  "Faculty evidence documents",
  "Docling document extraction",
  "RAG evidence index",
  "watsonx.ai IBM Granite model",
  "Faculty profile schema",
  "Human review and export",
  "watsonx Orchestrate reminders",
];
