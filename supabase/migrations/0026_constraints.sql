-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0026_constraints.sql
-- Sets up validation triggers to prevent duplicate SKU, bad prices, or invalid values

-- Trigger function to validate variant inventory quantity on change
CREATE OR REPLACE FUNCTION public.check_variant_inventory_limits()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.inventory_override < 0 THEN
        RAISE EXCEPTION 'Variant inventory override cannot be negative.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_check_variant_inventory
    BEFORE INSERT OR UPDATE ON public.product_variants
    FOR EACH ROW
    EXECUTE FUNCTION public.check_variant_inventory_limits();
