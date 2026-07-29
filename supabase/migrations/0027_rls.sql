-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0027_rls.sql
-- Enables Row Level Security (RLS) policies on all tables

-- Enable RLS
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_adjustments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_segments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- ─── 1. PRODUCTS, CATEGORIES, IMAGES (PUBLIC READ) ───────────
CREATE POLICY "Allow public read-only access to products" 
    ON public.products FOR SELECT USING (visibility_status = 'published');

CREATE POLICY "Allow admins write access to products" 
    ON public.products FOR ALL USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

CREATE POLICY "Allow public read-only access to categories" 
    ON public.categories FOR SELECT USING (true);

CREATE POLICY "Allow admins write access to categories" 
    ON public.categories FOR ALL USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

CREATE POLICY "Allow public read-only access to collections" 
    ON public.collections FOR SELECT USING (true);

CREATE POLICY "Allow admins write access to collections" 
    ON public.collections FOR ALL USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

CREATE POLICY "Allow public read-only access to product_images" 
    ON public.product_images FOR SELECT USING (true);

CREATE POLICY "Allow admins write access to product_images" 
    ON public.product_images FOR ALL USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

-- ─── 2. CARTS & WISHLISTS (OWNER READ/WRITE) ─────────────────
CREATE POLICY "Allow users access to own carts" 
    ON public.carts FOR ALL USING (
        auth.uid() = customer_id OR session_id = auth.uid()::TEXT
    );

CREATE POLICY "Allow users access to own cart_items" 
    ON public.cart_items FOR ALL USING (
        cart_id IN (SELECT id FROM public.carts WHERE customer_id = auth.uid() OR session_id = auth.uid()::TEXT)
    );

CREATE POLICY "Allow users access to own wishlists" 
    ON public.wishlists FOR ALL USING (
        auth.uid() = customer_id
    );

CREATE POLICY "Allow users access to own wishlist_items" 
    ON public.wishlist_items FOR ALL USING (
        wishlist_id IN (SELECT id FROM public.wishlists WHERE customer_id = auth.uid())
    );

-- ─── 3. ORDERS & PAYMENTS (OWNER SELECT, ADMIN ALL) ──────────
CREATE POLICY "Allow users to view own orders" 
    ON public.orders FOR SELECT USING (
        auth.uid() = customer_id OR auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

CREATE POLICY "Allow users to create own orders" 
    ON public.orders FOR INSERT WITH CHECK (
        auth.uid() = customer_id
    );

CREATE POLICY "Allow admins to edit all orders" 
    ON public.orders FOR UPDATE USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

CREATE POLICY "Allow users to view own order_items" 
    ON public.order_items FOR SELECT USING (
        order_id IN (SELECT id FROM public.orders WHERE customer_id = auth.uid() OR auth.uid() IN (SELECT id FROM public.admins WHERE active = true))
    );

CREATE POLICY "Allow users to insert own order_items" 
    ON public.order_items FOR INSERT WITH CHECK (
        order_id IN (SELECT id FROM public.orders WHERE customer_id = auth.uid())
    );

-- ─── 4. REVIEWS (PUBLIC READ, OWNER INSERT, ADMIN WRITE) ─────
CREATE POLICY "Allow public read-only access to approved reviews" 
    ON public.reviews FOR SELECT USING (approved = true OR auth.uid() = customer_id);

CREATE POLICY "Allow users to write reviews" 
    ON public.reviews FOR INSERT WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Allow admins approval access to reviews" 
    ON public.reviews FOR ALL USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE active = true)
    );

-- ─── 5. ADMINS LOGS & SETTINGS (SUPER ADMIN ONLY) ───────────
CREATE POLICY "Allow super admins all access to settings" 
    ON public.settings FOR ALL USING (
        auth.uid() IN (SELECT id FROM public.admins WHERE role_id IN (SELECT id FROM public.roles WHERE name = 'Super Admin'))
    );

CREATE POLICY "Allow public select on settings" 
    ON public.settings FOR SELECT USING (true);
