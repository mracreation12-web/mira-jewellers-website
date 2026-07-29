-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0029_seed_admin.sql
-- Seeds initial roles, permissions, categories, and settings

-- 1. Seed Roles
INSERT INTO public.roles (id, name) VALUES
    ('11111111-1111-1111-1111-111111111111', 'Super Admin'),
    ('22222222-2222-2222-2222-222222222222', 'Admin'),
    ('33333333-3333-3333-3333-333333333333', 'Sales Representative')
ON CONFLICT (name) DO NOTHING;

-- 2. Seed Permissions
INSERT INTO public.permissions (id, name) VALUES
    ('a0000000-0000-0000-0000-000000000000', 'all:all'),
    ('b0000000-0000-0000-0000-000000000000', 'products:read'),
    ('c0000000-0000-0000-0000-000000000000', 'products:write'),
    ('d0000000-0000-0000-0000-000000000000', 'orders:read'),
    ('e0000000-0000-0000-0000-000000000000', 'orders:write')
ON CONFLICT (name) DO NOTHING;

-- 3. Associate Role Permissions
INSERT INTO public.role_permissions (role_id, permission_id) VALUES
    ('11111111-1111-1111-1111-111111111111', 'a0000000-0000-0000-0000-000000000000'), -- Super Admin gets all
    ('22222222-2222-2222-2222-222222222222', 'b0000000-0000-0000-0000-000000000000'), -- Admin read products
    ('22222222-2222-2222-2222-222222222222', 'c0000000-0000-0000-0000-000000000000')  -- Admin write products
ON CONFLICT DO NOTHING;

-- 4. Seed Categories
INSERT INTO public.categories (name, slug, description) VALUES
    ('Rings', 'rings', 'Gold, diamond, and platinum luxury statement rings.'),
    ('Necklaces', 'necklaces', 'Elaborate bridal chokers and minimalist gold chains.'),
    ('Bracelets', 'bracelets', 'Bangles, tennis bracelets, and luxury bands.'),
    ('Earrings', 'earrings', 'Solitaire studs, jhumkas, and drop earrings.')
ON CONFLICT (name) DO NOTHING;

-- 5. Seed Collections
INSERT INTO public.collections (name, slug, description) VALUES
    ('Royal Bridal', 'royal-bridal', 'Intricate designs featuring heritage emeralds, rubies, and premium diamonds.'),
    ('Solitaire Premium', 'solitaire-premium', 'Classic solitaire rings, pendants, and eternity bands.'),
    ('Daily Minimalist', 'daily-minimalist', 'Sleek, lightweight 18K/22K gold jewellery pieces.')
ON CONFLICT (name) DO NOTHING;

-- 6. Seed Basic Settings
INSERT INTO public.settings (key, value) VALUES
    ('store_info', '{"name": "Mira Jewellers", "support_email": "support@mirajewellers.com", "currency": "GBP"}'::jsonb),
    ('shipping_rules', '{"free_shipping_threshold": 500.00, "flat_rate": 20.00}'::jsonb)
ON CONFLICT (key) DO NOTHING;
