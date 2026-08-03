-- ==============================================================================
-- DevForDevs Database Schema: Agency & Contact Inquiries
-- Safe to re-run: drops existing policies before recreating
-- ==============================================================================

-- 1. Create tables (IF NOT EXISTS = safe to re-run)
CREATE TABLE IF NOT EXISTS public.agency_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    agency_name TEXT NOT NULL,
    business_email TEXT NOT NULL,
    company_website TEXT,
    country TEXT NOT NULL,
    services JSONB DEFAULT '[]'::jsonb,
    project_volume TEXT DEFAULT '3-5 client projects / month',
    project_details TEXT,
    preferred_contact_method TEXT DEFAULT 'Email',
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'closed')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.contact_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'closed')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Indexes
CREATE INDEX IF NOT EXISTS idx_agency_inquiries_created_at ON public.agency_inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_agency_inquiries_status ON public.agency_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at ON public.contact_inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_status ON public.contact_inquiries(status);

-- 3. Enable RLS
ALTER TABLE public.agency_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- 4. Drop existing policies first (safe if they don't exist)
DROP POLICY IF EXISTS "Allow public insert to agency_inquiries" ON public.agency_inquiries;
DROP POLICY IF EXISTS "Allow public insert to contact_inquiries" ON public.contact_inquiries;
DROP POLICY IF EXISTS "Allow full access to agency_inquiries for service_role" ON public.agency_inquiries;
DROP POLICY IF EXISTS "Allow full access to contact_inquiries for service_role" ON public.contact_inquiries;

-- 5. Recreate policies
CREATE POLICY "Allow public insert to agency_inquiries"
ON public.agency_inquiries FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert to contact_inquiries"
ON public.contact_inquiries FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow full access to agency_inquiries for service_role"
ON public.agency_inquiries FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow full access to contact_inquiries for service_role"
ON public.contact_inquiries FOR ALL USING (true) WITH CHECK (true);

-- Done! Tables agency_inquiries and contact_inquiries are ready.
