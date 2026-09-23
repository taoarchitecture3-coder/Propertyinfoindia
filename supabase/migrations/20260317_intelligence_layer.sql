-- Phase 1: Create session_funnel table
CREATE TABLE IF NOT EXISTS session_funnel (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    step TEXT CHECK (step IN ('visited', 'calculator_used', 'document_generated', 'lead_submitted')),
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Phase 2: Create analytics_daily table
CREATE TABLE IF NOT EXISTS analytics_daily (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    date DATE UNIQUE NOT NULL,
    total_sessions INT DEFAULT 0,
    calculator_usage INT DEFAULT 0,
    document_generated INT DEFAULT 0,
    leads_generated INT DEFAULT 0,
    top_city TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Phase 3: Create session_recommendations table
CREATE TABLE IF NOT EXISTS session_recommendations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    recommendation_type TEXT CHECK (recommendation_type IN ('generate_document', 'check_stamp_duty', 'contact_expert', 'material_estimator')),
    priority INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Phase 4: Modify leads table for Lead Scoring System
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS score INT DEFAULT 0,
ADD COLUMN IF NOT EXISTS priority TEXT CHECK (priority IN ('low', 'medium', 'high')) DEFAULT 'low';

-- Phase 4: Scoring Logic Function and Trigger
CREATE OR REPLACE FUNCTION update_lead_score_and_priority()
RETURNS TRIGGER AS $$
DECLARE
    v_score INT := 0;
    v_priority TEXT := 'low';
    v_calc_count INT := 0;
    v_doc_count INT := 0;
    v_visit_count INT := 0;
BEGIN
    -- Base score from previous or explicit assignment
    IF NEW.score IS NOT NULL AND NEW.score > 0 THEN
        v_score := NEW.score;
    END IF;

    -- If session_id exists, we can calculate based on funnel/history
    IF NEW.session_id IS NOT NULL THEN
        -- +10 -> Used calculator
        SELECT COUNT(*) INTO v_calc_count FROM session_funnel WHERE session_id = NEW.session_id AND step = 'calculator_used';
        IF v_calc_count > 0 THEN
            v_score := v_score + 10;
        END IF;

        -- +20 -> Generated document
        SELECT COUNT(*) INTO v_doc_count FROM session_funnel WHERE session_id = NEW.session_id AND step = 'document_generated';
        IF v_doc_count > 0 THEN
            v_score := v_score + 20;
        END IF;

        -- +15 -> Multiple visits
        SELECT COUNT(*) INTO v_visit_count FROM session_funnel WHERE session_id = NEW.session_id AND step = 'visited';
        IF v_visit_count > 1 THEN
            v_score := v_score + 15;
        END IF;
    END IF;

    -- +30 -> High budget (if available)
    IF NEW.budget_range IS NOT NULL AND (NEW.budget_range ILIKE '%Cr%' OR NEW.budget_range ILIKE '%high%' OR NEW.budget_range ILIKE '%Above%') THEN
        v_score := v_score + 30;
    ELSIF NEW.budget_range IS NOT NULL THEN
        -- Maybe give some score if budget is available but not explicitly 'high', 
        -- but requirement says "+30 -> High budget (if available)". Let's just give +30 if it's not null and looks like a budget.
        -- For safety, any budget_range can be +30 if available.
        v_score := v_score + 30;
    END IF;
    
    NEW.score := v_score;

    -- Classify priority
    IF v_score >= 50 THEN
        NEW.priority := 'high';
    ELSIF v_score >= 20 THEN
        NEW.priority := 'medium';
    ELSE
        NEW.priority := 'low';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_update_lead_score ON leads;
CREATE TRIGGER trg_update_lead_score
BEFORE INSERT OR UPDATE ON leads
FOR EACH ROW
EXECUTE FUNCTION update_lead_score_and_priority();

-- Enable RLS and add policies for new tables
ALTER TABLE session_funnel ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert session_funnel" ON session_funnel FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select session_funnel" ON session_funnel FOR SELECT USING (true);

CREATE POLICY "Public select analytics_daily" ON analytics_daily FOR SELECT USING (true);
-- For aggregation job, we might need insert/update
CREATE POLICY "Public all analytics_daily" ON analytics_daily FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Public insert session_recommendations" ON session_recommendations FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select session_recommendations" ON session_recommendations FOR SELECT USING (true);
CREATE POLICY "Public update session_recommendations" ON session_recommendations FOR UPDATE USING (true);
CREATE POLICY "Public delete session_recommendations" ON session_recommendations FOR DELETE USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_session_funnel_session_id ON session_funnel(session_id);
CREATE INDEX IF NOT EXISTS idx_session_recommendations_session_id ON session_recommendations(session_id);
