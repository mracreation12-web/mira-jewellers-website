-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0012_certificates.sql
-- Sets up digital certificates registry

CREATE TABLE IF NOT EXISTS public.certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    certificate_number VARCHAR(100) UNIQUE NOT NULL,
    authority VARCHAR(50) NOT NULL CHECK (authority IN ('BIS Hallmark', 'GIA', 'IGI', 'SGL')),
    verification_url VARCHAR(512),
    expiry_date TIMESTAMPTZ,
    qr_code_url VARCHAR(512),
    pdf_url VARCHAR(512),
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID,
    is_deleted BOOLEAN DEFAULT false NOT NULL,
    version INTEGER DEFAULT 1 NOT NULL
);
