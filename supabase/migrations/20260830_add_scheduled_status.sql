-- Add 'scheduled' to blogs status check constraint
-- Run this in Supabase SQL Editor before seeding blogs

ALTER TABLE public.blogs DROP CONSTRAINT IF EXISTS blogs_status_check;
ALTER TABLE public.blogs ADD CONSTRAINT blogs_status_check 
  CHECK (status IN ('draft', 'published', 'scheduled', 'archived'));
