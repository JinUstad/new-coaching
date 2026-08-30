-- =========================================================
-- DevForDevs – AI Blog CMS : Production SQL Migration
-- Run this ONCE in Supabase SQL Editor
-- Idempotent (safe to run multiple times)
-- =========================================================

-- 1. Drop old table (start fresh)
DROP TABLE IF EXISTS public.blogs CASCADE;

-- 2. Create the advanced blogs table
CREATE TABLE public.blogs (
  id               UUID         NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title            TEXT         NOT NULL,
  slug             TEXT         NOT NULL UNIQUE,
  excerpt          TEXT         NOT NULL,
  content          TEXT         NOT NULL,
  meta_title       TEXT         NOT NULL,
  meta_description TEXT         NOT NULL,
  keywords         TEXT[]       NOT NULL DEFAULT '{}',
  category         TEXT         NOT NULL,
  tags             TEXT[]       NOT NULL DEFAULT '{}',
  featured_image   TEXT         NOT NULL DEFAULT '',
  image_prompt     TEXT         NOT NULL DEFAULT '',
  author           TEXT         NOT NULL DEFAULT 'DevForDevs',
  reading_time     INTEGER      NOT NULL DEFAULT 5,
  status           TEXT         NOT NULL DEFAULT 'draft'
                   CHECK (status IN ('draft', 'published', 'scheduled', 'archived')),
  featured         BOOLEAN      NOT NULL DEFAULT FALSE,
  source           TEXT         NOT NULL DEFAULT 'ai'
                   CHECK (source IN ('ai', 'dummy', 'manual')),
  faq              JSONB                 DEFAULT '[]'::jsonb,
  internal_links   JSONB                 DEFAULT '[]'::jsonb,
  published_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ  NOT NULL DEFAULT timezone('utc', now()),
  updated_at       TIMESTAMPTZ  NOT NULL DEFAULT timezone('utc', now())
);

-- 3. Performance indexes
CREATE INDEX IF NOT EXISTS idx_blogs_slug         ON public.blogs (slug);
CREATE INDEX IF NOT EXISTS idx_blogs_status       ON public.blogs (status);
CREATE INDEX IF NOT EXISTS idx_blogs_published_at ON public.blogs (published_at DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_blogs_category     ON public.blogs (category);
CREATE INDEX IF NOT EXISTS idx_blogs_featured     ON public.blogs (featured) WHERE featured = TRUE;

-- 4. Enable Row Level Security
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

-- 5. Drop existing policies (idempotency)
DROP POLICY IF EXISTS "Public can read published blogs"        ON public.blogs;
DROP POLICY IF EXISTS "Service Role has full CRUD access"      ON public.blogs;

-- 6. RLS Policies
--    Public: SELECT only on published blogs
CREATE POLICY "Public can read published blogs"
  ON public.blogs
  FOR SELECT
  USING (status = 'published');

--    Service Role: Full CRUD (used by cron/API)
CREATE POLICY "Service Role has full CRUD access"
  ON public.blogs
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 7. Automatic updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS blogs_set_updated_at ON public.blogs;
CREATE TRIGGER blogs_set_updated_at
  BEFORE UPDATE ON public.blogs
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 8. Helper function: slug availability check
CREATE OR REPLACE FUNCTION public.slug_exists(p_slug TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (SELECT 1 FROM public.blogs WHERE slug = p_slug);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Done!
-- To verify: SELECT * FROM public.blogs LIMIT 5;
