# Mishpacha Stone 2A — private storage foundation

This branch preserves the Stone 1 preview. Nothing here collects real data yet. The SQL migration is intended for a dedicated Cloudflare D1 database, not GitHub. Do not put applicant records, secrets, or database exports in this public repository.

## Setup (owner only)
1. In Cloudflare, create a dedicated D1 database named mishpacha-membership-test.
2. Apply migrations/0001_membership.sql in its SQL console.
3. Verify the table exists and is empty. Use fictional data only.
4. Before any public submission endpoint is enabled, configure a Pages D1 binding named MISHPACHA_DB, add server-side input validation and abuse protection, privacy notice/retention policy, and authenticated administrator routes. Test authorization on every route, including direct API calls, and use a separate production database.
5. Add real notification delivery only after authorization and persistence pass tests. Notifications should not expose applicant details on a lock screen by default.
6. Approval is not an account or access credential. Member identity verification, authentication, and authorization are a separate stage.

No live routes, secrets, permissions, or deployment settings are changed by this migration. Do not enable public submissions until the security and privacy gates have been verified.
