# Initial Integration Register

Status definitions:
- **Identified**: resource category or public entry point is visible.
- **To verify**: exact owner, source URL, data schema, permissions and deployment must be checked.
- **Not connected**: no API or data connection has been configured.

| ID | System / resource | Initial status | Proposed first connection | Preservation rule |
|---|---|---|---|---|
| INT-01 | cpdtrainings.org public website | Identified | Link directory / public content inventory | Do not modify public site |
| INT-02 | ZIET CPD Certificate Generator | Identified | Existing application link; API only if supported | Do not replace generator or certificate template |
| INT-03 | Short-Duration Workshop Timetable | To verify | Existing application link; read-only API if available | Preserve timetable application and source matrix |
| INT-04 | Session Matrix Google Sheet | To verify | Google Sheets API, read-only first | No writes during initial release |
| INT-05 | Participant Profile / OTP application | To verify | Existing application link; documented API if available | Preserve current participant records |
| INT-06 | TNA Dashboard | To verify | Existing application link / read-only export | Preserve historical responses |
| INT-07 | Workshop Feedback | To verify | Existing application link / read-only export | Preserve submitted feedback |
| INT-08 | Session-wise Feedback | To verify | Existing application link / read-only export | Preserve submitted feedback |
| INT-09 | PUSHTI completion evidence | To verify | Approved verification mechanism only | Do not infer completion |
| INT-10 | E-Content Hub | Identified as a resource category | Link directory | Preserve original files |
| INT-11 | Photo / Media Repository | To verify | Link directory; metadata only if approved | Preserve original media files |
| INT-12 | Training Calendar | Identified | Existing calendar link / read-only API | Do not overwrite calendar |
| INT-13 | Training reports and participant lists | Identified as public-site categories | Link directory / approved read-only source | Preserve historical reports |
| INT-14 | CPD guidelines and modules | Identified | Public resource directory | Preserve source documents |

## Verification checklist for every integration
- Confirm exact canonical URL and owner.
- Confirm hosting and deployment status.
- Identify source of truth and data owner.
- Record spreadsheet ID and tab names where applicable.
- Record field names, identifier rules and date/time conventions.
- Confirm authentication model and least-privilege scopes.
- Confirm API availability and rate limits.
- Test read-only retrieval against a small sample.
- Reconcile counts and representative records with the source.
- Record last successful sync and failure behaviour.
- Obtain approval before enabling any write operation.
