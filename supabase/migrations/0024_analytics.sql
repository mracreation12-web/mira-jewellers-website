-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0024_analytics.sql
-- Sets up analytics events table storing session clicks and metadata properties

CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_name VARCHAR(100) NOT NULL,
    user_id UUID, -- Nullable for anonymous actions
    properties JSONB, -- Holds queries, funnel steps, screen paths, heatmaps data
    created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);
