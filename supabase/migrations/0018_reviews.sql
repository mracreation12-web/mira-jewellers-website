-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0018_reviews.sql
-- Sets up product reviews including media attachments and admin replies

CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    
    -- Extended parameters
    photos TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    videos TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    admin_reply TEXT,
    verified_purchase BOOLEAN DEFAULT false NOT NULL,
    helpful_count INTEGER DEFAULT 0 NOT NULL CHECK (helpful_count >= 0),
    approved BOOLEAN DEFAULT false NOT NULL,

    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID,
    is_deleted BOOLEAN DEFAULT false NOT NULL,
    version INTEGER DEFAULT 1 NOT NULL
);
