-- Apply separately after reviewing in staging. No existing entitlements are modified.
CREATE TABLE IF NOT EXISTS academy_onboarding_intakes (
 id uuid PRIMARY KEY,
 profile_id uuid NOT NULL REFERENCES academy_profiles(id),
 organization_id uuid REFERENCES academy_organizations(id),
 payload jsonb NOT NULL,
 verified_purchase_snapshot jsonb NOT NULL DEFAULT '[]'::jsonb,
 version text NOT NULL,
 status text NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review','reviewed','archived')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS academy_onboarding_intakes_profile_created_idx ON academy_onboarding_intakes(profile_id,created_at DESC);
-- Intentionally no anonymous/public read API. Restrict database access to the existing trusted application role.

