-- Migration to add session tracking, calculation logs, and document storage tables

-- Phase 1: Create sessions table
CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY,
    city_id UUID REFERENCES cities(id) ON DELETE SET NULL,
    intent TEXT CHECK (intent IN ('buy', 'sell', 'build')),
    last_action TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Phase 2: Create calculation_logs table
CREATE TABLE IF NOT EXISTS calculation_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    type TEXT CHECK (type IN ('construction', 'stamp_duty', 'emi', 'material')),
    input_json JSONB,
    result_json JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Phase 3: Create documents table
CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    type TEXT CHECK (type IN ('rental', 'sale')),
    input_data JSONB,
    generated_content TEXT,
    file_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Phase 4: Upgrade leads table
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS source TEXT,
ADD COLUMN IF NOT EXISTS intent TEXT;

-- Add RLS Policies
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Allow public inserts and updates for tracking
CREATE POLICY "Public insert sessions" ON sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update sessions" ON sessions FOR UPDATE USING (true);
CREATE POLICY "Public insert calculation_logs" ON calculation_logs FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert documents" ON documents FOR INSERT WITH CHECK (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_sessions_city_id ON sessions(city_id);
CREATE INDEX IF NOT EXISTS idx_calculation_logs_session_id ON calculation_logs(session_id);
CREATE INDEX IF NOT EXISTS idx_documents_session_id ON documents(session_id);
CREATE INDEX IF NOT EXISTS idx_leads_session_id ON leads(session_id);
