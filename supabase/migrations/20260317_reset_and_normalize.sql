-- ⚠️ DESTRUCTIVE: Drop existing tables to ensure clean normalized schema
DROP TABLE IF EXISTS construction_cost; -- Old table (singular)
DROP TABLE IF EXISTS construction_costs; -- New table (plural)
DROP TABLE IF EXISTS material_prices;
DROP TABLE IF EXISTS stamp_duty; -- Old table (singular)
DROP TABLE IF EXISTS stamp_duties; -- New table (plural)
DROP TABLE IF EXISTS leads;
DROP TABLE IF EXISTS analytics_events;
DROP TABLE IF EXISTS cities;
DROP TABLE IF EXISTS states;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. States Table
CREATE TABLE states (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    iso_code TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Cities Table
CREATE TABLE cities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    state_id UUID NOT NULL REFERENCES states(id) ON DELETE CASCADE,
    tier TEXT,
    slug TEXT UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(state_id, name)
);

-- 3. Construction Costs Table
CREATE TABLE construction_costs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    city_id UUID NOT NULL REFERENCES cities(id) ON DELETE CASCADE UNIQUE,
    cost_low NUMERIC NOT NULL,
    cost_avg NUMERIC NOT NULL,
    cost_high NUMERIC NOT NULL,
    labor_percent NUMERIC,
    material_percent NUMERIC,
    last_updated DATE DEFAULT CURRENT_DATE
);

-- 4. Material Prices Table
CREATE TABLE material_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    state_id UUID NOT NULL REFERENCES states(id) ON DELETE CASCADE UNIQUE,
    cement NUMERIC NOT NULL,
    steel NUMERIC NOT NULL,
    sand NUMERIC NOT NULL,
    brick NUMERIC NOT NULL,
    unit_cement TEXT DEFAULT 'bag',
    unit_steel TEXT DEFAULT 'kg',
    unit_sand TEXT DEFAULT 'ton',
    unit_brick TEXT DEFAULT '1000 pcs',
    last_updated DATE DEFAULT CURRENT_DATE
);

-- 5. Stamp Duty Table
CREATE TABLE stamp_duties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    state_id UUID NOT NULL REFERENCES states(id) ON DELETE CASCADE UNIQUE,
    male_rate NUMERIC NOT NULL,
    female_rate NUMERIC NOT NULL,
    joint_rate NUMERIC,
    registration_fee_percent NUMERIC NOT NULL,
    registration_fee_cap NUMERIC,
    last_updated DATE DEFAULT CURRENT_DATE
);

-- 6. Leads Table
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    city_id UUID REFERENCES cities(id) ON DELETE SET NULL,
    budget_range TEXT,
    requirement_type TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Analytics Events Table
CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_name TEXT NOT NULL,
    properties JSONB,
    session_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_cities_state_id ON cities(state_id);
CREATE INDEX idx_cities_name ON cities(name);
CREATE INDEX idx_cities_slug ON cities(slug);
CREATE INDEX idx_construction_costs_city_id ON construction_costs(city_id);
CREATE INDEX idx_material_prices_state_id ON material_prices(state_id);
CREATE INDEX idx_stamp_duties_state_id ON stamp_duties(state_id);
CREATE INDEX idx_leads_city_id ON leads(city_id);
CREATE INDEX idx_analytics_created_at ON analytics_events(created_at);

-- Row Level Security (RLS)
ALTER TABLE states ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE construction_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE material_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE stamp_duties ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Policies

-- Public Read Access (Reference Data)
CREATE POLICY "Public read access for states" ON states FOR SELECT USING (true);
CREATE POLICY "Public read access for cities" ON cities FOR SELECT USING (true);
CREATE POLICY "Public read access for construction_costs" ON construction_costs FOR SELECT USING (true);
CREATE POLICY "Public read access for material_prices" ON material_prices FOR SELECT USING (true);
CREATE POLICY "Public read access for stamp_duties" ON stamp_duties FOR SELECT USING (true);

-- Leads: Public Insert, Admin Read
CREATE POLICY "Public insert leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read leads" ON leads FOR SELECT USING (auth.role() = 'service_role');

-- Analytics: Public Insert, Admin Read
CREATE POLICY "Public insert analytics" ON analytics_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read analytics" ON analytics_events FOR SELECT USING (auth.role() = 'service_role');
