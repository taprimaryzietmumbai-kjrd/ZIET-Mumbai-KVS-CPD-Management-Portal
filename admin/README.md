# ZIET CPD Administrator Dashboard — Foundation

This folder contains the first static interface prototype for the hybrid CPD architecture.

## Current state
- Responsive administrator dashboard shell: prototype only.
- No Google authentication is implemented.
- No live Google Sheets, Apps Script, GitHub, participant or certificate integration is active.
- No operational data is stored or displayed.
- This prototype must not be deployed as a production administrator portal.

## Security and production requirements
1. Implement Google Identity Services with server-side ID-token verification.
2. Maintain an administrator allowlist on the server. Google sign-in alone does not grant access.
3. Use a backend session with Secure, HttpOnly and SameSite cookies.
4. Keep OAuth secrets and API credentials on the server, never in browser JavaScript or this public repository.
5. Require authentication and authorisation on every protected API endpoint.
6. Start integrations in read-only mode; add writes only after source mapping, backup, reconciliation and approval.
7. Keep audit events for every administrative write.
8. Do not import browser-local CPD data into a central store without a separately approved migration and reconciliation.

## Existing application preservation
The existing public website and application repositories remain unchanged. This prototype is in a separate development branch and is not connected to production.

## Next development milestones
- Confirm the approved administrator Google account(s).
- Provision a Google Cloud project and OAuth web client.
- Provision a secured backend host and configure the admin subdomain.
- Build server-side authentication and API.
- Verify each source application and spreadsheet before enabling read-only integrations.
- Test access controls, backup and rollback before production deployment.
