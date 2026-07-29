-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0028_storage.sql
-- Sets up Supabase storage buckets and allowed MIME type parameters

-- Helper function to safely insert buckets with file size limits and mime types
CREATE OR REPLACE FUNCTION public.create_mira_bucket(
    bucket_id TEXT, 
    bucket_name TEXT, 
    is_public BOOLEAN, 
    size_limit BIGINT, 
    mime_types TEXT[]
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    VALUES (bucket_id, bucket_name, is_public, size_limit, mime_types)
    ON CONFLICT (id) DO UPDATE
    SET public = EXCLUDED.public,
        file_size_limit = EXCLUDED.file_size_limit,
        allowed_mime_types = EXCLUDED.allowed_mime_types;
END;
$$ LANGUAGE plpgsql;

-- 1. Create Public Buckets
SELECT public.create_mira_bucket(
    'product-images', 
    'product-images', 
    true, 
    15 * 1024 * 1024, -- 15MB
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
);

SELECT public.create_mira_bucket(
    'collection-images', 
    'collection-images', 
    true, 
    15 * 1024 * 1024, 
    ARRAY['image/jpeg', 'image/png', 'image/webp']
);

SELECT public.create_mira_bucket(
    'hero-images', 
    'hero-images', 
    true, 
    20 * 1024 * 1024, 
    ARRAY['image/jpeg', 'image/png', 'image/webp']
);

SELECT public.create_mira_bucket(
    'videos', 
    'videos', 
    true, 
    100 * 1024 * 1024, -- 100MB
    ARRAY['video/mp4', 'video/quicktime']
);

SELECT public.create_mira_bucket(
    'avatars', 
    'avatars', 
    true, 
    5 * 1024 * 1024, 
    ARRAY['image/jpeg', 'image/png', 'image/webp']
);

SELECT public.create_mira_bucket(
    'logos', 
    'logos', 
    true, 
    5 * 1024 * 1024, 
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
);

SELECT public.create_mira_bucket(
    'review-media', 
    'review-media', 
    true, 
    25 * 1024 * 1024, 
    ARRAY['image/jpeg', 'image/png', 'video/mp4']
);

-- 2. Create Private Buckets
SELECT public.create_mira_bucket(
    'certificates', 
    'certificates', 
    false, -- Private
    10 * 1024 * 1024, 
    ARRAY['application/pdf', 'image/jpeg', 'image/png']
);

SELECT public.create_mira_bucket(
    'documents', 
    'documents', 
    false, 
    20 * 1024 * 1024, 
    ARRAY['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
);

SELECT public.create_mira_bucket(
    'exports', 
    'exports', 
    false, 
    50 * 1024 * 1024, 
    ARRAY['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
);

SELECT public.create_mira_bucket(
    'reports', 
    'reports', 
    false, 
    50 * 1024 * 1024, 
    ARRAY['application/pdf', 'text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
);

SELECT public.create_mira_bucket(
    'invoice-pdf', 
    'invoice-pdf', 
    false, 
    10 * 1024 * 1024, 
    ARRAY['application/pdf']
);

-- Cleanup helper function
DROP FUNCTION public.create_mira_bucket(TEXT, TEXT, BOOLEAN, BIGINT, TEXT[]);
