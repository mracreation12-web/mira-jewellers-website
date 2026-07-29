-- MIRA JEWELLERS — SQL MIGRATIONS
-- 0022_appointments.sql
-- Sets up appointments with executive assignments and notes

CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
    admin_id UUID REFERENCES public.admins(id) ON DELETE SET NULL, -- Assigned Sales Executive
    appointment_date TIMESTAMPTZ NOT NULL,
    status VARCHAR(30) DEFAULT 'scheduled' NOT NULL CHECK (status IN ('scheduled', 'completed', 'cancelled', 'no_show', 'rescheduled')),
    
    -- Telemetry & notes
    reminder_sent BOOLEAN DEFAULT false NOT NULL,
    meeting_notes TEXT,

    created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID,
    is_deleted BOOLEAN DEFAULT false NOT NULL,
    version INTEGER DEFAULT 1 NOT NULL
);
