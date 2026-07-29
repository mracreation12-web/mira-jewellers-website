# Implementation Plan — Sprint 6.8: Enterprise Database Improvement

This plan upgrades the existing database layout to support enterprise luxury capabilities, multi-location inventory, variants, certificates, payment systems, RLS enhancements, and CRM extensions.

## User Review Required

> [!IMPORTANT]
> - All existing tables and columns are preserved for backward compatibility.
> - New tables will uniformly support UUID primary keys, audit metrics (`created_at`, `updated_at`, etc.), soft-delete support, and optimistic versioning.
> - Establishes a seamless migration path to roll out schema updates in phases.

---

## Proposed Database Schema Upgrades

### 1. New Tables (25+ Tables)
- **Product Options & Variants**: `product_variants`, `tags`, `product_tags`, `attributes`, `attribute_values`, `product_attributes`.
- **Digital Certificates**: `certificates`.
- **Inventory & Multi-Location**: `inventory_locations`, `inventory_transactions`, `inventory_adjustments`.
- **CRM Extensions**: `customer_addresses`, `customer_preferences`, `customer_notes`, `customer_segments`, `wishlists`, `wishlist_items`, `carts`, `cart_items`.
- **Transactions & Promos**: `payments`, `payment_transactions`, `refunds`, `coupons`, `coupon_usage`, `gift_cards`, `gift_card_transactions`.
- **CMS Systems**: `hero_slides`, `homepage_sections`, `banners`, `blogs`, `faq`, `testimonials`, `contact_messages`, `newsletter_subscribers`.
- **Media Extensions**: `media_folders`, `media_tags`, `media_usage`.
- **Notifications**: `notification_templates`, `notification_logs`, `email_queue`, `sms_queue`, `whatsapp_queue`.
- **Security & Audit Logs**: `admin_activity_logs`, `audit_logs`, `security_logs`.

---

## Verification Plan

### Manual Verification
1. Verify foreign key integrity for newly mapped entities (e.g. `product_variants` referring to `products`).
2. Audit that RLS statements securely restrict new entities (Wishlists, Carts, Payments).
3. Check index strategy for performance bottlenecks.
