-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0015_orders.sql
-- Sets up orders with multi-status tracking and shipment properties

CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
    
    -- Status states
    order_status VARCHAR(30) DEFAULT 'pending' NOT NULL CHECK (order_status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
    payment_status VARCHAR(30) DEFAULT 'pending' NOT NULL CHECK (payment_status IN ('pending', 'paid', 'refunded', 'failed')),
    packing_status VARCHAR(30) DEFAULT 'pending' NOT NULL CHECK (packing_status IN ('pending', 'packed', 'on_hold')),
    invoice_status VARCHAR(30) DEFAULT 'pending' NOT NULL CHECK (invoice_status IN ('pending', 'generated', 'sent')),
    delivery_status VARCHAR(30) DEFAULT 'pending' NOT NULL CHECK (delivery_status IN ('pending', 'in_transit', 'out_for_delivery', 'delivered', 'returned')),
    
    -- Totals
    total_amount NUMERIC(12,2) NOT NULL CHECK (total_amount >= 0),
    currency VARCHAR(3) DEFAULT 'GBP' NOT NULL,
    
    -- Shipping parameters
    shipping_address TEXT NOT NULL,
    tracking_number VARCHAR(100),
    courier_partner VARCHAR(100),
    expected_delivery TIMESTAMPTZ,
    
    notes TEXT,

    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID,
    is_deleted BOOLEAN DEFAULT false NOT NULL,
    version INTEGER DEFAULT 1 NOT NULL
);
