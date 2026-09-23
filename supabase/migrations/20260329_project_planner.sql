-- =================================================================
-- Project Planner Engine — Database Migration
-- Adds architects + project_profiles tables
-- =================================================================

-- Enable UUID extension (likely already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Architects Table
CREATE TABLE IF NOT EXISTS architects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    firm TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    budget_min NUMERIC,
    budget_max NUMERIC,
    project_types TEXT[] DEFAULT '{}',
    styles TEXT[] DEFAULT '{}',
    description TEXT,
    phone TEXT,
    email TEXT,
    website TEXT,
    instagram TEXT,
    verified BOOLEAN DEFAULT false,
    rating NUMERIC DEFAULT 0,
    projects_completed INT DEFAULT 0,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Project Profiles (saved user plans)
CREATE TABLE IF NOT EXISTS project_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id TEXT,
    user_name TEXT,
    user_phone TEXT,
    inputs JSONB NOT NULL DEFAULT '{}',
    generated_plan JSONB DEFAULT '{}',
    matched_architects JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_architects_city ON architects(city);
CREATE INDEX IF NOT EXISTS idx_architects_state ON architects(state);
CREATE INDEX IF NOT EXISTS idx_architects_verified ON architects(verified);
CREATE INDEX IF NOT EXISTS idx_project_profiles_session ON project_profiles(session_id);
CREATE INDEX IF NOT EXISTS idx_project_profiles_created ON project_profiles(created_at);

-- Row Level Security
ALTER TABLE architects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_profiles ENABLE ROW LEVEL SECURITY;

-- Policies: Architects are publicly readable
CREATE POLICY "Public read architects" ON architects FOR SELECT USING (true);

-- Policies: Project profiles — public insert, admin read
CREATE POLICY "Public insert project_profiles" ON project_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read project_profiles" ON project_profiles FOR SELECT USING (auth.role() = 'service_role');
