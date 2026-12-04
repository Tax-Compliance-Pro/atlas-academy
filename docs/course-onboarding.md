# Atlas Academy purchaser onboarding
The matching post-purchase form is available at /academy/onboarding after sign-in. Source is prepared for review; this PR does not deploy the feature or run migrations.

## Activate
1. Apply db/migrations/20261204_onboarding_intakes.sql in staging, then production through the normal migration process.
2. After the trusted TCP purchase grant has succeeded, redirect the signed-in purchaser to /academy/onboarding?organizationId=<purchased organization UUID>. The URL parameter is checked against active purchases owned by that profile, not trusted as authorization.
3. Add an optional Complete setup link in the account dashboard for customers who skip checkout onboarding. Learner invitations may link to /academy/onboarding without an organization parameter; no purchase is inferred.
4. Review pending records through the existing restricted admin/database process. A private Academy admin screen is a later integration task; do not expose rows in a public API. The separate shareable form has its own owner-only response dashboard and CSV export.

## Rules
- Submitted roles are requested setup types only. This endpoint does not create memberships, assign preparers, consume seats, grant courses, approve reseller status, apply branding, or modify course catalogs.
- Actual purchase titles, license IDs, organizations and seat counts are loaded server-side using purchaser_profile_id, ACTIVE status and date bounds. Never accept client supplied purchase snapshots.
- Multiple purchasing organizations require an explicit choice; no first-office shortcut.
- Each preparer completes their own learner form/invitation. Do not collect a staff roster or taxpayer identifiers in notes.
- Branding/logo and course choices are preferences pending agreement and review. Automated Stripe distributions are outside this build.
- Shareable responses are self-reported and must be matched with verified purchases. The app version stores its own authenticated purchase snapshot; no cross-site import is automatic.
- Contact form data is held in memory until submitted. Logo images are resized in the browser, encoded as PNG/JPEG, and stored with the private response. No bank information, Stripe secrets, taxpayer files, EFINs or PTINs are needed.

## Acceptance checks for Naeem
- Signed-in purchaser sees only their active, unexpired purchases and matching seat counts.
- Cross-office organization IDs fail; multiple-office accounts choose explicitly.
- Individual, ERO, master, sub and invited learner paths show correct conditional fields.
- Validation rejects bad email, nonlisted roles, invalid logo data, unconfirmed data and oversized bodies.
- Duplicate submission IDs do not create duplicate records; another profile cannot claim the same ID.
- Only the authenticated profile is authoritative; submitted names, emails, roles and parent names remain claims.
- Saving changes no entitlements, memberships, catalog policy or Stripe settings.
- Verify expired-session behavior, private admin review workflow and rollback in staging before merge/deploy.

## Validation completed
The shared form component and schema passed TypeScript in the Sites build. The shareable version was built and exercised in a local browser through reseller branding, review and successful durable submission. Anonymous CSV access returned 403. The Academy integration needs its own build and database checks in this repository before merge.

