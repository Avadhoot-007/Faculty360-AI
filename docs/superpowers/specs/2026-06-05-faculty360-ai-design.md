# Faculty360 AI Design

Date: 2026-06-05
Problem Statement: No. 30 - Faculty Digital Profile Builder (RAG-Based)

## Goal

Faculty360 AI is a fast, presentation-ready proof of concept that helps faculty members create and maintain accreditation-ready digital profiles from scattered academic records such as CVs, publications, certificates, FDPs, patents, grants, and achievement lists.

The demo will show how IBM technologies can reduce manual profile preparation effort, improve consistency, and support institutional needs for NAAC/NBA accreditation, promotions, research collaboration, and faculty visibility.

## Strict Project Constraints

- The project must clearly solve a real educational or institutional problem.
- IBM technology usage must be explicit throughout the demo and presentation.
- The core IBM story is:
  - Docling extracts structured content from uploaded PDFs, CVs, and certificates.
  - IBM Granite on watsonx.ai normalizes, classifies, summarizes, and rewrites profile data.
  - RAG grounds generated outputs in institutional profile templates and accreditation requirements.
  - watsonx Orchestrate can be positioned as the automation layer for reminders and profile refresh tasks.
- The proof of concept does not need live production integrations.
- The demo must show user interaction and visible functionality.
- The final deliverable should support a 2-3 minute video or PowerPoint presentation.

## Target Users

- Faculty members who need to maintain academic profiles.
- Department coordinators who collect faculty records for accreditation.
- IQAC, NBA, or NAAC teams that need consistent faculty data.
- Research and placement cells that need searchable faculty expertise.

## User Pain Points

- Faculty records are scattered across CVs, certificates, spreadsheets, emails, and research portals.
- Profile formats vary across departments and faculty members.
- Accreditation teams repeatedly ask for the same information in different formats.
- Manual profile updates are time-consuming and error-prone.
- Institutions lack a quick way to identify missing faculty achievements or evidence documents.

## Proposed Solution

Faculty360 AI will be a web-based demo app with a guided workflow:

1. Select or upload sample faculty documents.
2. Extract academic facts such as qualifications, publications, FDPs, patents, grants, awards, certifications, and teaching areas.
3. Review the extracted evidence with confidence indicators.
4. Generate a standardized faculty digital profile.
5. View an accreditation-readiness checklist that highlights missing fields.
6. Preview an export-ready profile/report suitable for institutional use.

For speed, the first version will use local sample documents and deterministic mock AI outputs that demonstrate the intended IBM Granite and Docling behavior. The architecture and UI will make clear where IBM services are used in a real deployment.

## Recommended Demo Scope

The demo should include one complete fictional faculty profile and enough sample evidence to feel realistic:

- CV or resume sample.
- Publication list sample.
- FDP/certificate sample.
- Patent/grant/award sample.
- Institution profile template.

The app will focus on the highest-value workflow instead of broad account management or real external integrations.

## Application Views

### Dashboard

Shows profile completeness, evidence count, missing accreditation fields, recent updates, and a quick action to build or refresh a profile.

### Document Intake

Lets the user choose bundled sample documents for the fastest reliable demo. It displays document type, extraction status, and detected academic categories. Real arbitrary file upload is out of scope for the first version.

### AI Extraction Review

Shows extracted facts grouped by category. Each fact includes source evidence and a confidence state so the demo feels responsible and auditable.

### Profile Builder

Generates standardized sections:

- Basic academic identity.
- Qualifications.
- Teaching expertise.
- Publications.
- Projects and grants.
- FDPs and certifications.
- Awards and achievements.
- Institutional contribution summary.

### Accreditation Readiness

Displays missing or weak fields for NAAC/NBA-style reporting, such as missing publication evidence, incomplete qualification details, missing FDP proof, or outdated profile sections.

### Export Preview

Shows a polished faculty profile report preview that can be used in the presentation or video demo.

## Data Flow

1. Faculty documents enter the system.
2. Docling extracts text and document structure.
3. Extracted chunks are indexed for RAG.
4. Granite classifies facts and maps them to a faculty profile schema.
5. The app stores structured faculty profile data.
6. Granite generates human-readable summaries from grounded evidence.
7. The UI presents extracted evidence, profile completeness, and export preview.

## Architecture

The proof of concept will use a simple frontend-first architecture:

- Vite React frontend for the demo UI.
- Local JSON files for sample faculty documents, extracted facts, and profile schema.
- Mock service functions that simulate Docling extraction and Granite generation.
- Clear architecture diagram showing the intended IBM Cloud deployment path.

Production architecture shown in the presentation:

- Web app frontend.
- Document storage.
- Docling extraction pipeline.
- Vector index for RAG.
- watsonx.ai with IBM Granite.
- Faculty profile database.
- watsonx Orchestrate reminders and update workflows.

## Responsible AI

The project will emphasize:

- Human review before final profile export.
- Source-grounded extraction with evidence references.
- Confidence indicators for extracted facts.
- No unsupported claims generated without evidence.
- Faculty consent and document privacy.
- Bias reduction by using a standardized profile schema.
- Clear separation between extracted facts and AI-written summaries.

## Error Handling

The demo should handle:

- Missing evidence by showing checklist warnings.
- Low-confidence extracted facts by asking for review.
- Empty or invalid upload states with clear next actions.
- Profile sections that cannot be generated because required inputs are missing.

## Testing And Verification

The first implementation should verify:

- The app starts locally.
- Main views render without console errors.
- The guided demo path works from intake to export preview.
- Sample data maps correctly into the faculty profile.
- Mobile and desktop layouts are readable.
- The IBM architecture and responsible AI story are visible in the UI or presentation materials.

## Out Of Scope For Fast Build

- Real authentication.
- Real database persistence.
- Live watsonx.ai API integration.
- Real Docling execution on arbitrary PDFs.
- Scraping Google Scholar, Scopus, ORCID, or institutional websites.
- Multi-faculty admin management.
- Final PDF export.

## Success Criteria

The project is successful if a viewer can understand within 2-3 minutes:

- What problem faculty and institutions face.
- How Faculty360 AI solves it.
- Where IBM Granite, Docling, RAG, and IBM Cloud fit.
- How the demo turns scattered documents into a useful faculty profile.
- Why the approach is feasible, responsible, and scalable.
