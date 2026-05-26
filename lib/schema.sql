-- ═══════════════════════════════════════════════════════════════
-- FITNESS TRACKER — SUPABASE SCHEMA
-- Run this entire file in your Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════

-- ─── Goals / Profile (single row, always upserted) ───────────────────────────
CREATE TABLE IF NOT EXISTS goals (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  current_weight DECIMAL(5,2)  NOT NULL,
  goal_weight    DECIMAL(5,2)  NOT NULL,
  height         DECIMAL(5,1)  NOT NULL,  -- cm
  age            INT           NOT NULL,
  gender         TEXT          NOT NULL CHECK (gender IN ('male','female')),
  activity_level TEXT          NOT NULL,
  goal_type      TEXT          NOT NULL CHECK (goal_type IN ('lose_fat','gain_muscle','maintain')),
  weight_unit    TEXT          NOT NULL DEFAULT 'kg' CHECK (weight_unit IN ('kg','lbs')),
  calorie_goal   INT           NOT NULL,
  protein_goal   INT           NOT NULL,
  carb_goal      INT           NOT NULL,
  fat_goal       INT           NOT NULL,
  water_goal     INT           NOT NULL,  -- ml
  updated_at     TIMESTAMPTZ   DEFAULT now()
);

-- ─── Food Log ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS food_log (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date       DATE          NOT NULL,
  meal_type  TEXT          NOT NULL CHECK (meal_type IN ('breakfast','lunch','dinner','snacks')),
  name       TEXT          NOT NULL,
  calories   DECIMAL(7,1)  NOT NULL DEFAULT 0,
  protein    DECIMAL(6,1)  NOT NULL DEFAULT 0,
  carbs      DECIMAL(6,1)  NOT NULL DEFAULT 0,
  fat        DECIMAL(6,1)  NOT NULL DEFAULT 0,
  quantity   DECIMAL(6,2)  NOT NULL DEFAULT 1,
  unit       TEXT          NOT NULL DEFAULT 'serving',
  created_at TIMESTAMPTZ   DEFAULT now()
);

CREATE INDEX IF NOT EXISTS food_log_date_idx ON food_log(date);

-- ─── Saved / Favourite Foods ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS saved_foods (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name         TEXT          NOT NULL,
  calories     DECIMAL(7,1)  NOT NULL DEFAULT 0,  -- per serving
  protein      DECIMAL(6,1)  NOT NULL DEFAULT 0,
  carbs        DECIMAL(6,1)  NOT NULL DEFAULT 0,
  fat          DECIMAL(6,1)  NOT NULL DEFAULT 0,
  unit         TEXT          NOT NULL DEFAULT 'serving',
  serving_size DECIMAL(6,2)  NOT NULL DEFAULT 1,
  is_favorite  BOOLEAN       NOT NULL DEFAULT false,
  use_count    INT           NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ   DEFAULT now()
);

-- ─── Water Log ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS water_log (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date       DATE  NOT NULL,
  amount_ml  INT   NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS water_log_date_idx ON water_log(date);

-- ─── Weight Log ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS weight_log (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date       DATE          NOT NULL UNIQUE,  -- one entry per day
  weight     DECIMAL(5,2)  NOT NULL,
  unit       TEXT          NOT NULL DEFAULT 'kg' CHECK (unit IN ('kg','lbs')),
  notes      TEXT,
  created_at TIMESTAMPTZ   DEFAULT now()
);

CREATE INDEX IF NOT EXISTS weight_log_date_idx ON weight_log(date);

-- ─── Daily Check-in / Notes ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS daily_log (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date         DATE  NOT NULL UNIQUE,
  notes        TEXT,
  mood         INT   CHECK (mood BETWEEN 1 AND 5),
  energy_level INT   CHECK (energy_level BETWEEN 1 AND 5),
  created_at   TIMESTAMPTZ DEFAULT now()
);

-- ─── Habits ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS habits (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name       TEXT  NOT NULL,
  icon       TEXT  NOT NULL DEFAULT '⭐',
  color      TEXT  NOT NULL DEFAULT '#22c55e',
  sort_order INT   NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS habit_completions (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  habit_id   UUID  NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  date       DATE  NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(habit_id, date)
);

CREATE INDEX IF NOT EXISTS habit_completions_date_idx ON habit_completions(date);
