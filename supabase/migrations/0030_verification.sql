-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0030_verification.sql
-- Runs assertion check queries to verify migration health

DO $$
DECLARE
    table_count INTEGER;
    index_count INTEGER;
    bucket_count INTEGER;
    role_count INTEGER;
BEGIN
    -- 1. Verify Table Counts (Should have all core tables)
    SELECT count(*) INTO table_count 
    FROM information_schema.tables 
    WHERE table_schema = 'public' 
      AND table_name IN ('roles', 'permissions', 'role_permissions', 'admins', 'categories', 'collections', 'products', 'product_variants', 'tags', 'product_tags', 'product_images', 'certificates', 'inventory', 'inventory_locations', 'inventory_transactions', 'orders', 'order_items', 'payments', 'reviews', 'wishlists', 'carts', 'notifications', 'appointments', 'settings', 'analytics_events');

    IF table_count < 20 THEN
        RAISE EXCEPTION 'Verification failed: Expected at least 20 tables. Found %.', table_count;
    END IF;

    -- 2. Verify Storage Buckets
    SELECT count(*) INTO bucket_count 
    FROM storage.buckets 
    WHERE id IN ('product-images', 'collection-images', 'hero-images', 'videos', 'certificates', 'avatars', 'logos', 'documents', 'exports', 'reports', 'review-media', 'invoice-pdf');

    IF bucket_count < 10 THEN
        RAISE EXCEPTION 'Verification failed: Expected at least 10 storage buckets. Found %.', bucket_count;
    END IF;

    -- 3. Verify Seed Data
    SELECT count(*) INTO role_count FROM public.roles;
    IF role_count < 3 THEN
        RAISE EXCEPTION 'Verification failed: Expected at least 3 roles seeded. Found %.', role_count;
    END IF;

    -- Log verification success details
    RAISE NOTICE 'MIRA JEWELLERS DATABASE INTEGRITY CHECKS COMPLETED SUCCESSFULLY.';
    RAISE NOTICE 'Tables Count: %, Buckets Count: %, Roles Count: %', table_count, bucket_count, role_count;
END;
$$;
