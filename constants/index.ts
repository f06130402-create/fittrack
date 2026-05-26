import type { ActivityLevel, GoalType } from '@/types'

// ─── Activity Level Multipliers (Mifflin-St Jeor) ─────────────────────────────
export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary:         1.2,
  lightly_active:    1.375,
  moderately_active: 1.55,
  very_active:       1.725,
  extra_active:      1.9,
}

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary:         'Sedentary (desk job, little/no exercise)',
  lightly_active:    'Lightly Active (1–3x/week)',
  moderately_active: 'Moderately Active (4–5x/week)',
  very_active:       'Very Active (6–7x/week)',
  extra_active:      'Extra Active (athlete / physical job)',
}

// ─── Goal Calorie Adjustments ─────────────────────────────────────────────────
export const GOAL_CALORIE_DELTA: Record<GoalType, number> = {
  lose_fat:      -500,   // 0.5kg/week deficit
  gain_muscle:   +300,   // lean bulk surplus
  maintain:       0,
}

export const GOAL_LABELS: Record<GoalType, string> = {
  lose_fat:     '🔥 Lose Fat',
  gain_muscle:  '💪 Gain Muscle',
  maintain:     '⚖️  Maintain Weight',
}

// ─── Macro Split by Goal (% of calories) ─────────────────────────────────────
export const MACRO_SPLITS: Record<GoalType, { protein: number; carbs: number; fat: number }> = {
  lose_fat:     { protein: 0.35, carbs: 0.40, fat: 0.25 },
  gain_muscle:  { protein: 0.30, carbs: 0.45, fat: 0.25 },
  maintain:     { protein: 0.25, carbs: 0.50, fat: 0.25 },
}

// ─── Calories per gram ────────────────────────────────────────────────────────
export const CALS_PER_GRAM = {
  protein: 4,
  carbs:   4,
  fat:     9,
}

// ─── Water goal base (ml per kg bodyweight) ──────────────────────────────────
export const WATER_ML_PER_KG = 35

// ─── Quick-add water buttons ─────────────────────────────────────────────────
export const WATER_QUICK_ADD = [
  { label: '150ml',  amount: 150 },
  { label: '250ml',  amount: 250 },
  { label: '330ml',  amount: 330 },
  { label: '500ml',  amount: 500 },
  { label: '750ml',  amount: 750 },
  { label: '1L',     amount: 1000 },
]

// ─── Meal sections ────────────────────────────────────────────────────────────
export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snacks'] as const

export const MEAL_LABELS = {
  breakfast: '🌅 Breakfast',
  lunch:     '☀️  Lunch',
  dinner:    '🌙 Dinner',
  snacks:    '🍎 Snacks',
}

export const MEAL_ICONS = {
  breakfast: '🌅',
  lunch:     '☀️',
  dinner:    '🌙',
  snacks:    '🍎',
}

// ─── Chart colors ─────────────────────────────────────────────────────────────
export const CHART_COLORS = {
  calories: '#22c55e',
  protein:  '#3b82f6',
  carbs:    '#f59e0b',
  fat:      '#ef4444',
  water:    '#06b6d4',
  weight:   '#a855f7',
}

// ─── Mood & Energy labels ─────────────────────────────────────────────────────
export const MOOD_LABELS: Record<number, string> = {
  1: '😫',
  2: '😕',
  3: '😐',
  4: '🙂',
  5: '😄',
}

export const ENERGY_LABELS: Record<number, string> = {
  1: '🪫',
  2: '😴',
  3: '⚡',
  4: '🔋',
  5: '🚀',
}

// ─── Default habits ───────────────────────────────────────────────────────────
export const DEFAULT_HABITS = [
  { name: 'Workout',       icon: '🏋️', color: '#22c55e' },
  { name: 'Hit Protein',   icon: '🥩', color: '#3b82f6' },
  { name: 'Hit Water',     icon: '💧', color: '#06b6d4' },
  { name: 'Sleep 8hrs',    icon: '😴', color: '#a855f7' },
  { name: 'No Junk Food',  icon: '🚫', color: '#ef4444' },
]
