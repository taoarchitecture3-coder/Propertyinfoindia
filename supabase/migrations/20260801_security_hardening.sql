-- Security hardening: close overly-permissive RLS policies introduced in earlier
-- migrations. The application now performs privileged reads/writes (session
-- bookkeeping, funnel analytics, recommendations, analytics_daily aggregation,
-- admin construction-cost edits) from trusted server routes using the Supabase
-- service_role key, which bypasses RLS entirely. Anonymous (anon-key) access no
-- longer needs — and should not have — direct read/write access to this data.

-- session_funnel: previously publicly SELECT-able, letting anyone dump every
-- visitor's session_id plus behavioral metadata via the PostgREST endpoint.
DROP POLICY IF EXISTS "Public select session_funnel" ON session_funnel;

-- analytics_daily: previously had a catch-all "FOR ALL USING (true) WITH CHECK (true)"
-- policy, letting anyone rewrite or delete site-wide aggregate analytics.
-- Public read-only access is fine (no PII); the daily rollup is now written by
-- the cron job via the service_role client.
DROP POLICY IF EXISTS "Public all analytics_daily" ON analytics_daily;

-- session_recommendations: only ever read/written by trusted server routes;
-- drop all anon policies (previously select/update/delete had no ownership
-- scoping, allowing any caller to read or tamper with any session's data).
DROP POLICY IF EXISTS "Public select session_recommendations" ON session_recommendations;
DROP POLICY IF EXISTS "Public update session_recommendations" ON session_recommendations;
DROP POLICY IF EXISTS "Public delete session_recommendations" ON session_recommendations;
DROP POLICY IF EXISTS "Public insert session_recommendations" ON session_recommendations;

-- sessions: init/update now go through the service_role client server-side,
-- so anonymous insert/update (previously unscoped "USING (true)") is no
-- longer required and is removed to prevent tampering with arbitrary sessions.
DROP POLICY IF EXISTS "Public insert sessions" ON sessions;
DROP POLICY IF EXISTS "Public update sessions" ON sessions;
