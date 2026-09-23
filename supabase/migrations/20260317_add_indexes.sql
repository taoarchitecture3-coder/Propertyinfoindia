-- Add indexes for performance optimization

-- Optimize city lookups for construction cost
CREATE INDEX IF NOT EXISTS idx_city ON construction_cost(city);

-- Optimize state lookups for material prices
CREATE INDEX IF NOT EXISTS idx_state_material ON material_prices(state);

-- Optimize state lookups for stamp duty
CREATE INDEX IF NOT EXISTS idx_state_stamp ON stamp_duty(state);

-- Create leads table for lead capture
CREATE TABLE IF NOT EXISTS leads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    city TEXT NOT NULL,
    budget TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create analytics_events table
CREATE TABLE IF NOT EXISTS analytics_events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_name TEXT NOT NULL,
    event_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
