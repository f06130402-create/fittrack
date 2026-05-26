import type { Goals, Gender, ActivityLevel, GoalType } from '@/types'
import {
  ACTIVITY_MULTIPLIERS,
  GOAL_CALORIE_DELTA,
  MACRO_SPLITS,
  CALS_PER_GRAM,
  WATER_ML_PER_KG,
} from '@/constants'

/**
 * Mifflin-St Jeor BMR formula
 * Male:   10×weight(kg) + 6.25×height(cm) − 5×age + 5
 * Female: 10×weight(kg) + 6.25×height(cm) − 5×age − 161
 */
export function calculateBMR(
  weight: number,
  height: number,
  age: number,
  gender: Gender
): number {
  const base = 10 * weight + 6.25 * height - 5 * age
  return gender === 'male' ? base + 5 : base - 161
}

/** Total Daily Energy Expenditure */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel])
}

/** Calorie goal adjusted for goal type */
export function calculateCalorieGoal(tdee: number, goalType: GoalType): number {
  return Math.round(tdee + GOAL_CALORIE_DELTA[goalType])
}

/**
 * Calculate macro targets in grams
 * Returns { protein, carbs, fat } in grams
 */
export function calculateMacros(
  calorieGoal: number,
  goalType: GoalType
): { protein: number; carbs: number; fat: number } {
  const split = MACRO_SPLITS[goalType]
  return {
    protein: Math.round((calorieGoal * split.protein) / CALS_PER_GRAM.protein),
    carbs:   Math.round((calorieGoal * split.carbs)   / CALS_PER_GRAM.carbs),
    fat:     Math.round((calorieGoal * split.fat)     / CALS_PER_GRAM.fat),
  }
}

/** Water goal in ml based on bodyweight */
export function calculateWaterGoal(weightKg: number): number {
  return Math.round(weightKg * WATER_ML_PER_KG)
}

/**
 * Full goal calculation pipeline.
 * Takes raw user inputs, returns all calculated targets.
 */
export function calculateAllGoals(input: {
  current_weight: number
  goal_weight: number
  height: number
  age: number
  gender: Gender
  activity_level: ActivityLevel
  goal_type: GoalType
  weight_unit: 'kg' | 'lbs'
}): Omit<Goals, 'id' | 'updated_at'> {
  // Convert to kg if needed
  const weightKg =
    input.weight_unit === 'lbs'
      ? input.current_weight / 2.20462
      : input.current_weight

  const bmr          = calculateBMR(weightKg, input.height, input.age, input.gender)
  const tdee         = calculateTDEE(bmr, input.activity_level)
  const calorieGoal  = calculateCalorieGoal(tdee, input.goal_type)
  const macros       = calculateMacros(calorieGoal, input.goal_type)
  const waterGoal    = calculateWaterGoal(weightKg)

  return {
    ...input,
    calorie_goal: calorieGoal,
    protein_goal: macros.protein,
    carb_goal:    macros.carbs,
    fat_goal:     macros.fat,
    water_goal:   waterGoal,
  }
}

/**
 * Estimate weeks to reach goal weight
 * Based on calorie surplus/deficit
 */
export function estimateWeeksToGoal(
  currentWeight: number,
  goalWeight: number,
  goalType: GoalType
): number | null {
  if (goalType === 'maintain') return null
  const diff = Math.abs(goalWeight - currentWeight)
  // ~0.5kg per week for fat loss, ~0.3kg per week for muscle gain
  const weeklyChange = goalType === 'lose_fat' ? 0.5 : 0.3
  return Math.round(diff / weeklyChange)
}
