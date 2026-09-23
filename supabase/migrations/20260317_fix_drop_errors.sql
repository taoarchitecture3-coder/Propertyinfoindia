DO $$ 
BEGIN 
    -- 1. Drop construction_cost (Handle both Table and View)
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'construction_cost') THEN
        DROP TABLE public.construction_cost CASCADE;
    END IF;
    IF EXISTS (SELECT FROM pg_views WHERE schemaname = 'public' AND viewname = 'construction_cost') THEN
        DROP VIEW public.construction_cost CASCADE;
    END IF;

    -- 2. Drop material_prices (Handle both Table and View)
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'material_prices') THEN
        DROP TABLE public.material_prices CASCADE;
    END IF;
    IF EXISTS (SELECT FROM pg_views WHERE schemaname = 'public' AND viewname = 'material_prices') THEN
        DROP VIEW public.material_prices CASCADE;
    END IF;

    -- 3. Drop stamp_duty (Handle both Table and View)
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'stamp_duty') THEN
        DROP TABLE public.stamp_duty CASCADE;
    END IF;
    IF EXISTS (SELECT FROM pg_views WHERE schemaname = 'public' AND viewname = 'stamp_duty') THEN
        DROP VIEW public.stamp_duty CASCADE;
    END IF;

    -- 4. Drop other tables
    DROP TABLE IF EXISTS public.construction_costs CASCADE;
    DROP TABLE IF EXISTS public.material_prices_data CASCADE;
    DROP TABLE IF EXISTS public.stamp_duties CASCADE;
    DROP TABLE IF EXISTS public.leads CASCADE;
    DROP TABLE IF EXISTS public.analytics_events CASCADE;
    DROP TABLE IF EXISTS public.cities CASCADE;
    DROP TABLE IF EXISTS public.states CASCADE;

END $$;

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

-- 3. Construction Costs Table (Normalized)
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

-- 4. Material Prices Table (Normalized - Renamed to _data to allow View with original name)
CREATE TABLE material_prices_data (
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

-- 5. Stamp Duty Table (Normalized)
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

-- 6. Leads Table (Direct Mapping)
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

-- 7. Analytics Events Table (Fixed Column Name)
CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_name TEXT NOT NULL,
    event_data JSONB, -- Renamed from properties to match code
    session_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_cities_state_id ON cities(state_id);
CREATE INDEX idx_cities_name ON cities(name);
CREATE INDEX idx_cities_slug ON cities(slug);
CREATE INDEX idx_construction_costs_city_id ON construction_costs(city_id);
CREATE INDEX idx_material_prices_state_id ON material_prices_data(state_id);
CREATE INDEX idx_stamp_duties_state_id ON stamp_duties(state_id);
CREATE INDEX idx_leads_city_id ON leads(city_id);
CREATE INDEX idx_analytics_created_at ON analytics_events(created_at);

-- Row Level Security (RLS)
ALTER TABLE states ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE construction_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE material_prices_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE stamp_duties ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public read access for states" ON states FOR SELECT USING (true);
CREATE POLICY "Public read access for cities" ON cities FOR SELECT USING (true);
CREATE POLICY "Public read access for construction_costs" ON construction_costs FOR SELECT USING (true);
CREATE POLICY "Public read access for material_prices_data" ON material_prices_data FOR SELECT USING (true);
CREATE POLICY "Public read access for stamp_duties" ON stamp_duties FOR SELECT USING (true);

CREATE POLICY "Public insert leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read leads" ON leads FOR SELECT USING (auth.role() = 'service_role');

CREATE POLICY "Public insert analytics" ON analytics_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read analytics" ON analytics_events FOR SELECT USING (auth.role() = 'service_role');


-- ==========================================
-- COMPATIBILITY LAYER (Views & Triggers)
-- ==========================================

-- 1. View: construction_cost (Singular, matches code)
CREATE OR REPLACE VIEW construction_cost AS
SELECT
    cc.id,
    c.name AS city,
    s.name AS state,
    cc.cost_low,
    cc.cost_avg,
    cc.cost_high,
    cc.labor_percent,
    cc.material_percent,
    cc.last_updated
FROM
    construction_costs cc
JOIN
    cities c ON cc.city_id = c.id
JOIN
    states s ON c.state_id = s.id;

-- 2. View: material_prices (Matches code)
CREATE OR REPLACE VIEW material_prices AS
SELECT
    mp.id,
    s.name AS state,
    mp.cement,
    mp.steel,
    mp.sand,
    mp.brick,
    mp.last_updated
FROM
    material_prices_data mp
JOIN
    states s ON mp.state_id = s.id;

-- 3. View: stamp_duty (Singular, matches code)
CREATE OR REPLACE VIEW stamp_duty AS
SELECT
    sd.id,
    s.name AS state,
    sd.male_rate AS male,
    sd.female_rate AS female,
    sd.registration_fee_percent AS registration_fee,
    sd.registration_fee_cap,
    sd.last_updated
FROM
    stamp_duties sd
JOIN
    states s ON sd.state_id = s.id;


-- ==========================================
-- ADMIN WRITE SUPPORT (Triggers)
-- ==========================================

-- Function to handle updates on construction_cost view
CREATE OR REPLACE FUNCTION update_construction_cost_view()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE construction_costs
    SET
        cost_low = NEW.cost_low,
        cost_avg = NEW.cost_avg,
        cost_high = NEW.cost_high,
        labor_percent = NEW.labor_percent,
        material_percent = NEW.material_percent,
        last_updated = CURRENT_DATE
    WHERE id = OLD.id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for construction_cost view
CREATE TRIGGER trg_update_construction_cost
INSTEAD OF UPDATE ON construction_cost
FOR EACH ROW
EXECUTE FUNCTION update_construction_cost_view();
