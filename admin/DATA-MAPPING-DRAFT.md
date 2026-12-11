# CPD Master Data Mapping — Draft

This is a proposed logical model only. It does not create, migrate, modify or merge any source records.

## Source-of-truth rule
Each existing application or spreadsheet remains authoritative for the data it currently owns until the data owner approves a change. The new dashboard should maintain references to source records first, not duplicate entire historical datasets.

## Logical entities

| Entity | Proposed key | Suggested fields | Source / authority |
|---|---|---|---|
| Academic Year | academic_year_id | label, start_date, end_date, status | CPD configuration |
| Workshop | workshop_id | title, dates, mode, venue, region, status, source_ref | Existing workshop register / verified source |
| Participant | participant_id | employee_code, name, designation, region, vidyalaya, source_ref | Existing participant profile source |
| Resource Person | resource_person_id | name, organisation, expertise, source_ref | Verified resource-person source |
| Session | session_id | workshop_id, date, title, start_time, end_time, resource_person_id, source_ref | Session Matrix |
| Attendance | attendance_id | participant_id, session_id, status, verified_by, verified_at | Approved attendance source |
| Assessment | assessment_id | participant_id, workshop_id, assessment_type, score, completion_status, source_ref | TNA / assessment source |
| Feedback | feedback_id | participant_id, workshop_id or session_id, submitted_at, source_ref | Feedback application |
| Assignment | assignment_id | participant_id, workshop_id, submission_status, verification_status, source_ref | Approved assignment source |
| CPD Credit | cpd_credit_id | participant_id, activity_ref, eligible_hours, approval_status, evidence_ref | Verified attendance / approved CPD activity |
| Certificate | certificate_id | participant_id, workshop_id, certificate_ref, issue_date, status, source_ref | Existing Certificate Generator / register |

## Identifier rules
- Prefer an existing stable employee code for participant matching only after validation.
- Never use a person's name as a unique identifier.
- Use source-system IDs where available and retain them as source references.
- New internal IDs must be unique, immutable and generated server-side.
- Suggested workshop/session ID patterns are proposals, not replacements for current IDs.
- Record source system, source record ID, last verified timestamp and sync status for every imported reference.

## Data-quality and reconciliation rules
1. Match records using verified identifiers, not fuzzy name matching alone.
2. Flag duplicates for administrator review; do not auto-merge.
3. Preserve original date, time zone, units and source values.
4. Record missing or conflicting fields as exceptions; do not silently guess.
5. Keep imported values read-only until the source owner approves write-back.
6. Reconcile source counts and a representative sample before declaring an integration live.
7. Keep an audit record for every manual correction and every approved synchronisation.

## Privacy and access
- Collect only fields necessary for CPD administration.
- Do not expose personal records through the public website or a public GitHub Pages build.
- Apply least-privilege Google API scopes.
- Keep tokens and secrets server-side.
- Restrict administrative endpoints to the approved Google-account allowlist.
- Define retention and deletion rules with the responsible KVS/ZIET authority before production use.

## Open mapping decisions
- Confirm canonical employee identifier and participant profile source.
- Confirm exact workshop register and Session Matrix spreadsheet IDs and tab names.
- Confirm attendance source and approved attendance rules.
- Confirm CPD hour rounding, partial attendance and overlapping-session rules.
- Confirm which assessment, assignment and PUSHTI checks are mandatory for each programme.
- Confirm the existing certificate reference format and verification method.
