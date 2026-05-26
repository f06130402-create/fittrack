// ─── Goal Types ────────────────────────────────────────────────────────────────
export type GoalType = 'lose_fat' | 'gain_muscle' | 'maintain'
export type ActivityLevel = 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extra_active'
export type WeightUnit = 'kg' | 'lbs'
export type Gender = 'male' | 'female'

export interface Goals {
  id?: string
  current_weight: number
  goal_weight: number
  height: number
  age: number
  gender: Gender
  activity_level: ActivityLevel
  goal_type: GoalType
  weight_unit: WeightUnit
  // Auto-calculated
  calorie_goal: number
  protein_goal: number
  carb_goal: number
  fat_goal: number
  water_goal: number
  updated_at?: string
}

// ─── Food Types ────────────────────────────────────────────────────────────────
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snacks'

export interface FoodEntry {
  id?: string
  date: string          // YYYY-MM-DD
  meal_type: MealType
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  quantity: number
  unit: string
  created_at?: string
}

export interface SavedFood {
  id?: string
  name: string
  calories: number      // per serving
  protein: number
  carbs: number
  fat: number
  unit: string
  serving_size: number
  is_favorite: boolean
  use_count: number
  created_at?: string
}

// ─── Water Types ───────────────────────────────────────────────────────────────
export interface WaterEntry {
  id?: string
  date: string
  amount_ml: number
  created_at?: string
}

export interface WaterDaySummary {
  date: string
  total_ml: number
  goal_ml: number
  entries: WaterEntry[]
}

// ─── Weight Types ──────────────────────────────────────────────────────────────
export interface WeightEntry {
  id?: string
  date: string
  weight: number
  unit: WeightUnit
  notes?: string
  created_at?: string
}

// ─── Daily Log Types ───────────────────────────────────────────────────────────
export type MoodLevel = 1 | 2 | 3 | 4 | 5
export type EnergyLevel = 1 | 2 | 3 | 4 | 5

export interface DailyLog {
  id?: string
  date: string
  notes?: string
  mood?: MoodLevel
  energy_level?: EnergyLevel
  created_at?: string
}

// ─── Habit Types ───────────────────────────────────────────────────────────────
export interface Habit {
  id?: string
  name: string
  icon: string
  color: string
  sort_order: number
  created_at?: string
}

export interface HabitCompletion {
  id?: string
  habit_id: string
  date: string
  created_at?: string
}

export interface HabitWithCompletion extends Habit {
  completed_today: boolean
  streak: number
}

// ─── Analytics Types ───────────────────────────────────────────────────────────
export interface DayNutrition {
  date: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface WeeklyStats {
  avg_calories: number
  avg_protein: number
  avg_carbs: number
  avg_fat: number
  avg_water_ml: number
  weight_change: number
  days_logged: number
}

// ─── Dashboard Types ───────────────────────────────────────────────────────────
export interface DashboardData {
  today: string
  calories_eaten: number
  calorie_goal: number
  protein_eaten: number
  protein_goal: number
  carbs_eaten: number
  carb_goal: number
  fat_eaten: number
  fat_goal: number
  water_ml: number
  water_goal_ml: number
  current_weight: number | null
  goal_weight: number
  weight_unit: WeightUnit
  streak: number
}

// ─── API Response Types ────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data?: T
  error?: string
}
