# Backend authentication foundation

## Purpose
Initial server-side authentication scaffold for the ZIET CPD administrator dashboard.

## Important status
This is development code, not a production-ready deployment. It has not been installed, tested against a configured Google OAuth client, security-reviewed, or deployed.

## Required environment variables
- `GOOGLE_CLIENT_ID`: OAuth 2.0 Web client ID created in the approved Google Cloud project.
- `SESSION_SECRET`: long, random secret (at least 32 random bytes); store in the hosting provider's secret manager.
- `ADMIN_EMAILS`: comma-separated authorised administrator email addresses; configure only in server-side environment/secret management. Do not commit the actual email allowlist to this repository.
- `NODE_ENV=production` in production.

The administrator email supplied by the project owner is intended for this server-side allowlist. It is not embedded in source code or public configuration.

## Security notes and production blockers
1. Use HTTPS only in production. The `__Host-` cookie requires Secure in production.
2. Configure the correct trusted proxy setting for the chosen host.
3. cookie-session stores a signed (not encrypted) minimal identity object in the browser cookie. Do not put access tokens, secrets or sensitive personal information in it. For production institutional use, prefer a server-side session store (e.g. managed Redis/Firestore) and opaque session IDs after security review.
4. Add CSRF protection for state-changing endpoints and verify Origin/Host.
5. Add structured audit logging, alerting, dependency scanning and security tests.
6. Configure OAuth authorised JavaScript origins and redirect/origin settings for the final admin subdomain.
7. Do not enable Sheets or Apps Script access until least-privilege scopes and source ownership are approved.
8. Never expose Google service-account private keys or OAuth client secrets to the browser or repository.
9. Verify account allowlisting against the institution's approved administrator list before production.
10. Conduct security review and test login, logout, expiry, unauthorised account rejection and session invalidation.

## Endpoints
- `GET /health`: basic process health only.
- `GET /api/auth/config`: returns public OAuth client ID.
- `POST /api/auth/login`: verifies Google ID token server-side and checks administrator allowlist.
- `GET /api/auth/me`: authenticated session check.
- `POST /api/auth/logout`: clears current session.

No CPD source data is read or modified by this service.
