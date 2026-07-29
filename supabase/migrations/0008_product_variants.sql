-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0008_product_variants.sql
-- Sets up product variants options (Ring size, metal, weight etc)

CREATE TABLE IF NOT EXISTS public.product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    sku VARCHAR(50) UNIQUE NOT NULL,
    barcode VARCHAR(100) UNIQUE,
    price_override NUMERIC(12,2) CHECK (price_override >= 0),
    inventory_override INTEGER CHECK (inventory_override >= 0),
    
    -- Option properties
    ring_size VARCHAR(20),
    metal VARCHAR(50),
    weight_grams NUMERIC(8,3) CHECK (weight_grams >= 0),
    
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID,
    is_deleted BOOLEAN DEFAULT false NOT NULL,
    version INTEGER DEFAULT 1 NOT NULL
);
