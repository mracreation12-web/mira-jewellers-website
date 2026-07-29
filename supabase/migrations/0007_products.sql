-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0007_products.sql
-- Sets up products with detailed metadata, hallmarking, and luxury specs

CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(270) UNIQUE NOT NULL,
    description TEXT,
    price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
    compare_at_price NUMERIC(12,2) CHECK (compare_at_price >= price),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
    collection_id UUID REFERENCES public.collections(id) ON DELETE SET NULL,
    
    -- Tax & Labour
    gst_percent NUMERIC(5,2) DEFAULT 3.00 NOT NULL CHECK (gst_percent >= 0),
    making_charge NUMERIC(12,2) DEFAULT 0.00 NOT NULL CHECK (making_charge >= 0),

    -- Extended Luxury specifications
    hallmark_info JSONB,
    diamond_info JSONB,
    stone_info JSONB,
    weight_info JSONB,
    manufacturing_info JSONB,

    -- Search engine flags & details
    seo JSONB,
    search_metadata JSONB,
    
    -- Sorting & Priority parameters
    display_order INTEGER DEFAULT 0 NOT NULL,
    featured BOOLEAN DEFAULT false NOT NULL,
    best_seller BOOLEAN DEFAULT false NOT NULL,
    new_arrival BOOLEAN DEFAULT false NOT NULL,
    popularity_score NUMERIC(5,2) DEFAULT 0.00 NOT NULL,
    visibility_status VARCHAR(30) DEFAULT 'draft' NOT NULL CHECK (visibility_status IN ('draft', 'published', 'archived')),

    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID,
    is_deleted BOOLEAN DEFAULT false NOT NULL,
    version INTEGER DEFAULT 1 NOT NULL
);
