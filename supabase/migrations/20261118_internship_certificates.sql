-- ==============================================================================
-- DevForDevs: Internship Certificates & Public QR Verification
-- Safe to re-run.
--
-- Security model:
--   * RLS is ENABLED and NO policies are granted to `anon` / `authenticated`.
--     The table is therefore unreachable with the public anon key.
--   * All reads/writes go through Next.js server code using the service-role key
--     (which bypasses RLS). Public verification is served by a controlled,
--     read-only server route that only returns issued/revoked records.
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.internship_certificates (
    id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    verification_id        TEXT NOT NULL UNIQUE,
    employee_id            TEXT NOT NULL UNIQUE,
    certificate_number     TEXT NOT NULL UNIQUE,
    candidate_name         TEXT NOT NULL,
    candidate_email        TEXT NOT NULL,
    candidate_phone        TEXT NOT NULL,
    organization           TEXT NOT NULL DEFAULT 'DevforDevs',
    certificate_type       TEXT NOT NULL DEFAULT 'Internship Completion Certificate',
    internship_domain      TEXT NOT NULL DEFAULT 'Full Stack Developer',
    internship_start_date  DATE NOT NULL,
    internship_end_date    DATE NOT NULL,
    duration_months        INTEGER NOT NULL CHECK (duration_months BETWEEN 1 AND 60),
    manager_name           TEXT NOT NULL,
    manager_designation    TEXT NOT NULL,
    manager_phone          TEXT NOT NULL,
    manager_remarks        TEXT,
    issue_date             DATE,
    status                 TEXT NOT NULL DEFAULT 'draft'
                           CHECK (status IN ('draft', 'issued', 'revoked')),
    issued_at              TIMESTAMPTZ,
    revoked_at             TIMESTAMPTZ,
    revocation_reason      TEXT,
    created_at             TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at             TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    CONSTRAINT internship_dates_valid CHECK (internship_end_date >= internship_start_date),
    CONSTRAINT verification_id_format CHECK (
        verification_id ~ '^[0-9A-HJKMNP-TV-Z]{5}(-[0-9A-HJKMNP-TV-Z]{5}){3}$'
    ),
    CONSTRAINT employee_id_format CHECK (employee_id ~ '^DFD-INT-[0-9]{4}-[0-9]{4}$'),
    -- An issued or revoked certificate must carry an issue date.
    CONSTRAINT issued_requires_issue_date CHECK (status = 'draft' OR issue_date IS NOT NULL)
);

-- For tables created before the domain column existed.
ALTER TABLE public.internship_certificates
    ADD COLUMN IF NOT EXISTS internship_domain TEXT NOT NULL DEFAULT 'Full Stack Developer';

CREATE INDEX IF NOT EXISTS idx_internship_certificates_status
    ON public.internship_certificates(status);
CREATE INDEX IF NOT EXISTS idx_internship_certificates_created_at
    ON public.internship_certificates(created_at DESC);

-- Keep updated_at fresh on every update.
CREATE OR REPLACE FUNCTION public.set_internship_certificates_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_internship_certificates_updated_at ON public.internship_certificates;
CREATE TRIGGER trg_internship_certificates_updated_at
    BEFORE UPDATE ON public.internship_certificates
    FOR EACH ROW EXECUTE FUNCTION public.set_internship_certificates_updated_at();

-- Lock the table down: RLS on, no anon/authenticated policies.
ALTER TABLE public.internship_certificates ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.internship_certificates FROM anon, authenticated;
