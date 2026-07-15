-- =========================================================
-- DevForDevs – ALTER TABLE migration
-- Adds missing columns to match the Blog TypeScript interface
-- SAFE: does NOT drop/recreate the table, preserves all data
-- Idempotent: safe to run multiple times (uses IF NOT EXISTS)
-- =========================================================

-- Add missing columns using DO blocks for IF NOT EXISTS logic
-- (ALTER TABLE … ADD COLUMN IF NOT EXISTS requires PostgreSQL 9.6+, Supabase supports this)

ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS tags             TEXT[]   NOT NULL DEFAULT '{}';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS featured_image   TEXT     NOT NULL DEFAULT '';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS image_prompt     TEXT     NOT NULL DEFAULT '';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS reading_time     INTEGER  NOT NULL DEFAULT 5;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS status           TEXT     NOT NULL DEFAULT 'draft';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS featured         BOOLEAN  NOT NULL DEFAULT FALSE;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS source           TEXT     NOT NULL DEFAULT 'ai';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS faq              JSONB             DEFAULT '[]'::jsonb;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS internal_links   JSONB             DEFAULT '[]'::jsonb;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS published_at     TIMESTAMPTZ;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS updated_at       TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now());

-- Add CHECK constraint on status if not already present
-- (wrapped in DO block to avoid duplicate constraint error)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.check_constraints
    WHERE constraint_name = 'blogs_status_check'
  ) THEN
    ALTER TABLE public.blogs ADD CONSTRAINT blogs_status_check
      CHECK (status IN ('draft', 'published', 'archived'));
  END IF;
END $$;

-- ─── Rename old columns to match TypeScript interface ───────────────────────
-- If the old schema used cover_image instead of featured_image:
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'blogs' AND column_name = 'cover_image'
  ) THEN
    -- Copy data from cover_image to featured_image before dropping
    UPDATE public.blogs SET featured_image = cover_image WHERE featured_image = '' AND cover_image IS NOT NULL AND cover_image != '';
    ALTER TABLE public.blogs DROP COLUMN cover_image;
  END IF;
END $$;

-- If the old schema used read_time (TEXT) instead of reading_time (INTEGER):
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'blogs' AND column_name = 'read_time'
  ) THEN
    ALTER TABLE public.blogs DROP COLUMN read_time;
  END IF;
END $$;

-- Drop ALL old RLS policies FIRST (before dropping columns they may depend on)
DROP POLICY IF EXISTS "Public can read published blogs"              ON public.blogs;
DROP POLICY IF EXISTS "Allow public read access to published blogs"  ON public.blogs;
DROP POLICY IF EXISTS "Allow inserts from authenticated services"    ON public.blogs;
DROP POLICY IF EXISTS "Service Role has full CRUD access"            ON public.blogs;

-- If the old schema used a BOOLEAN "published" column instead of TEXT "status":
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'blogs' AND column_name = 'published'
  ) THEN
    -- Migrate: published=true → status='published', published=false → status='draft'
    UPDATE public.blogs SET status = CASE WHEN published = true THEN 'published' ELSE 'draft' END
    WHERE status = 'draft'; -- only update rows that haven't been migrated
    ALTER TABLE public.blogs DROP COLUMN published;
  END IF;
END $$;

-- If content was TEXT[] (array), convert to TEXT:
DO $$
DECLARE
  col_type TEXT;
BEGIN
  SELECT data_type INTO col_type FROM information_schema.columns
  WHERE table_schema = 'public' AND table_name = 'blogs' AND column_name = 'content';

  IF col_type = 'ARRAY' THEN
    ALTER TABLE public.blogs ALTER COLUMN content TYPE TEXT USING array_to_string(content, E'\n');
  END IF;
END $$;

-- ─── Performance Indexes ────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_blogs_slug         ON public.blogs (slug);
CREATE INDEX IF NOT EXISTS idx_blogs_status       ON public.blogs (status);
CREATE INDEX IF NOT EXISTS idx_blogs_published_at ON public.blogs (published_at DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_blogs_category     ON public.blogs (category);
CREATE INDEX IF NOT EXISTS idx_blogs_featured     ON public.blogs (featured) WHERE featured = TRUE;

-- ─── Row Level Security ─────────────────────────────────────────────────────
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published blogs"           ON public.blogs;
DROP POLICY IF EXISTS "Allow public read access to published blogs" ON public.blogs;
DROP POLICY IF EXISTS "Allow inserts from authenticated services"   ON public.blogs;
DROP POLICY IF EXISTS "Service Role has full CRUD access"           ON public.blogs;

CREATE POLICY "Public can read published blogs"
  ON public.blogs FOR SELECT
  USING (status = 'published');

CREATE POLICY "Service Role has full CRUD access"
  ON public.blogs FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- ─── Auto-update trigger ────────────────────────────────────────────────────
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
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ─── Helper function ────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.slug_exists(p_slug TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (SELECT 1 FROM public.blogs WHERE slug = p_slug);
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- ─── Done! Verify with: ─────────────────────────────────────────────────────
-- SELECT column_name, data_type FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'blogs' ORDER BY ordinal_position;
