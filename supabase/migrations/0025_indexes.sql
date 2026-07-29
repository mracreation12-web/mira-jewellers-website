-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0025_indexes.sql
-- Creates optimized indexes for query search, filtering and sorting

-- Products Indexes
CREATE UNIQUE INDEX IF NOT EXISTS idx_products_slug_active 
    ON public.products(slug) 
    WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_products_sku_active 
    ON public.products(sku) 
    WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_products_category 
    ON public.products(category_id);

CREATE INDEX IF NOT EXISTS idx_products_collection 
    ON public.products(collection_id) 
    WHERE collection_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_products_created_at 
    ON public.products(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_products_featured 
    ON public.products(featured) 
    WHERE featured IS TRUE;

CREATE INDEX IF NOT EXISTS idx_products_popularity 
    ON public.products(popularity_score DESC);

-- GIN Full Text Search Index for Products name and description
CREATE INDEX IF NOT EXISTS idx_products_fts 
    ON public.products 
    USING gin(to_tsvector('english', name || ' ' || coalesce(description, '')));

-- Variants Indexes
CREATE UNIQUE INDEX IF NOT EXISTS idx_variants_sku_active 
    ON public.product_variants(sku) 
    WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_variants_product 
    ON public.product_variants(product_id);

-- Inventory Indexes
CREATE INDEX IF NOT EXISTS idx_inventory_location 
    ON public.inventory(location_id);

-- Orders Indexes
CREATE INDEX IF NOT EXISTS idx_orders_customer 
    ON public.orders(customer_id);

CREATE INDEX IF NOT EXISTS idx_orders_status 
    ON public.orders(order_status);

CREATE INDEX IF NOT EXISTS idx_orders_created_at 
    ON public.orders(created_at DESC);

-- Appointments Indexes
CREATE INDEX IF NOT EXISTS idx_appointments_date 
    ON public.appointments(appointment_date DESC);

CREATE INDEX IF NOT EXISTS idx_appointments_status 
    ON public.appointments(status);

-- Reviews Indexes
CREATE INDEX IF NOT EXISTS idx_reviews_product_approved 
    ON public.reviews(product_id) 
    WHERE approved IS TRUE;

-- Customers Indexes
CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_email_active 
    ON public.customers(email) 
    WHERE deleted_at IS NULL;

-- Notifications Indexes
CREATE INDEX IF NOT EXISTS idx_notifications_unread 
    ON public.notifications(user_id) 
    WHERE read IS FALSE;

-- Analytics Indexes
CREATE INDEX IF NOT EXISTS idx_analytics_created 
    ON public.analytics_events(created_at DESC);

-- Outbox Email Queues Indexes
CREATE INDEX IF NOT EXISTS idx_email_queue_pending 
    ON public.email_queue(status) 
    WHERE status = 'pending';
