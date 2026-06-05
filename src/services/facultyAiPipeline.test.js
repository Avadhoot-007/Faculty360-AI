import { describe, expect, test } from "vitest";
import { facultyDocuments, readinessRules } from "../data/facultyDemoData.js";
import {
  buildFacultyProfile,
  calculateReadiness,
  extractEvidence,
  getWorkflowMetrics,
} from "./facultyAiPipeline.js";

describe("faculty AI pipeline", () => {
  test("extracts source-grounded evidence from sample documents", () => {
    const evidence = extractEvidence(facultyDocuments);

    expect(evidence).toHaveLength(15);
    expect(evidence[0]).toMatchObject({
      category: "Identity",
      sourceId: "cv-001",
      confidence: "high",
    });
    expect(evidence.some((item) => item.category === "Publications")).toBe(
      true,
    );
  });

  test("builds a faculty profile from extracted evidence", () => {
    const profile = buildFacultyProfile(extractEvidence(facultyDocuments));

    expect(profile.name).toBe("Dr. Ananya Rao");
    expect(profile.designation).toBe("Associate Professor, Computer Science");
    expect(profile.sections.publications.items).toHaveLength(4);
    expect(profile.sections.institutionalContribution.summary).toContain("NBA");
  });

  test("calculates accreditation readiness using fixed rules", () => {
    const profile = buildFacultyProfile(extractEvidence(facultyDocuments));
    const readiness = calculateReadiness(profile, readinessRules);

    expect(readiness.score).toBe(86);
    expect(readiness.items).toHaveLength(7);
    expect(
      readiness.items.some((item) => item.status === "Needs evidence"),
    ).toBe(true);
  });

  test("returns dashboard metrics for the workflow", () => {
    const profile = buildFacultyProfile(extractEvidence(facultyDocuments));
    const readiness = calculateReadiness(profile, readinessRules);
    const metrics = getWorkflowMetrics(facultyDocuments, profile, readiness);

    expect(metrics.documents).toBe(4);
    expect(metrics.evidenceItems).toBe(15);
    expect(metrics.profileCompleteness).toBe(86);
    expect(metrics.missingItems).toBe(1);
  });
});
