-- Create construction_cost table
CREATE TABLE IF NOT EXISTS construction_cost (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    cost_low NUMERIC NOT NULL,
    cost_avg NUMERIC NOT NULL,
    cost_high NUMERIC NOT NULL,
    labor_percent NUMERIC,
    material_percent NUMERIC,
    last_updated DATE DEFAULT CURRENT_DATE
);

-- Create material_prices table
CREATE TABLE IF NOT EXISTS material_prices (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    state TEXT NOT NULL,
    cement NUMERIC NOT NULL,
    steel NUMERIC NOT NULL,
    sand NUMERIC NOT NULL,
    brick NUMERIC NOT NULL,
    last_updated DATE DEFAULT CURRENT_DATE
);

-- Create stamp_duty table
CREATE TABLE IF NOT EXISTS stamp_duty (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    state TEXT NOT NULL,
    male NUMERIC NOT NULL,
    female NUMERIC NOT NULL,
    registration_fee NUMERIC NOT NULL,
    registration_fee_cap NUMERIC,
    last_updated DATE DEFAULT CURRENT_DATE
);
