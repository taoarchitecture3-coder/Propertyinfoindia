# Database Architecture & Procedures

## 1. Schema Design
We are moving to a fully normalized schema to ensure data consistency and reduce redundancy.

### Core Tables

#### `states`
- **id** (UUID, PK): Unique identifier
- **name** (Text, Unique): State name (e.g., 'Maharashtra')
- **iso_code** (Text, Unique, Nullable): ISO code if available
- **created_at** (Timestamptz)

#### `cities`
- **id** (UUID, PK): Unique identifier
- **name** (Text): City name (e.g., 'Pune')
- **state_id** (UUID, FK -> states.id): Foreign key to state
- **tier** (Text, Nullable): Tier classification (1, 2, 3)
- **slug** (Text, Unique): URL-friendly slug
- **created_at** (Timestamptz)
- **Unique Constraint**: (state_id, name)

### Domain Tables

#### `construction_costs`
- **id** (UUID, PK)
- **city_id** (UUID, FK -> cities.id, Unique)
- **cost_low** (Numeric)
- **cost_avg** (Numeric)
- **cost_high** (Numeric)
- **labor_percent** (Numeric)
- **material_percent** (Numeric)
- **last_updated** (Date)

#### `material_prices`
- **id** (UUID, PK)
- **state_id** (UUID, FK -> states.id, Unique)
- **cement** (Numeric)
- **steel** (Numeric)
- **sand** (Numeric)
- **brick** (Numeric)
- **unit_cement** (Text, Default 'bag')
- **unit_steel** (Text, Default 'kg')
- **unit_sand** (Text, Default 'ton')
- **unit_brick** (Text, Default '1000 pcs')
- **last_updated** (Date)

#### `stamp_duties`
- **id** (UUID, PK)
- **state_id** (UUID, FK -> states.id, Unique)
- **male_rate** (Numeric)
- **female_rate** (Numeric)
- **joint_rate** (Numeric, Nullable)
- **registration_fee_percent** (Numeric)
- **registration_fee_cap** (Numeric, Nullable)
- **last_updated** (Date)

### User Data Tables

#### `leads`
- **id** (UUID, PK)
- **name** (Text)
- **phone** (Text)
- **email** (Text, Nullable)
- **city_id** (UUID, FK -> cities.id, Nullable)
- **budget_range** (Text)
- **requirement_type** (Text)
- **created_at** (Timestamptz)

#### `analytics_events`
- **id** (UUID, PK)
- **event_name** (Text)
- **properties** (JSONB)
- **session_id** (Text, Nullable)
- **created_at** (Timestamptz)

## 2. Indexing Strategy
- **Foreign Keys**: Index all FK columns (`state_id`, `city_id`) to speed up joins.
- **Search**: B-Tree index on `cities(name)` and `states(name)` for autocomplete/search.
- **Filtering**: Index on `construction_costs(cost_avg)` for "sort by cost" queries.
- **Analytics**: BRIN index on `analytics_events(created_at)` for time-series queries.

## 3. Security (RLS)
- **Public Read**: Enabled for `states`, `cities`, `construction_costs`, `material_prices`, `stamp_duties`.
- **Admin Write**: All tables restricted to service role or specific admin users.
- **Leads Write**: Public insert allowed (with rate limiting/captcha validation in API layer).
- **Leads Read**: Service role only.

## 4. Backup & Recovery
- **Automated Backups**: Daily backups managed by Supabase Platform.
- **PITR**: Point-in-Time Recovery enabled for production tier (recommended).
- **Disaster Recovery**:
  - Regular export of reference data to JSON (in codebase).
  - Migration scripts version controlled in `supabase/migrations`.

## 5. Performance Monitoring
- **Query Performance**: Monitor `pg_stat_statements` for slow queries.
- **Connection Pooling**: Use Supabase Transaction Pool (port 6543) for serverless functions.
- **Caching**: API routes implement stale-while-revalidate caching.

## 6. Migration Workflow
1. Development: Create migration SQL file in `supabase/migrations`.
2. Testing: Apply to local/staging Supabase instance.
3. Production: Apply via Supabase CLI or Dashboard during deployment window.
4. Data Seeding: Run `scripts/seed-normalized.js` for static data updates.
