import type { FoodEntry, SavedFood, MealType } from '@/types'
import { supabase } from '@/lib/supabase'

// ─── Food Log ────────────────────────────────────────────────────────────────

/** Get all food entries for a specific date */
export async function getFoodLog(date: string): Promise<FoodEntry[]> {
  const { data, error } = await supabase
    .from('food_log')
    .select('*')
    .eq('date', date)
    .order('created_at', { ascending: true })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Get food entries for a date range (for analytics) */
export async function getFoodLogRange(from: string, to: string): Promise<FoodEntry[]> {
  const { data, error } = await supabase
    .from('food_log')
    .select('*')
    .gte('date', from)
    .lte('date', to)
    .order('date', { ascending: true })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Add a food entry */
export async function addFoodEntry(entry: Omit<FoodEntry, 'id' | 'created_at'>): Promise<FoodEntry> {
  const { data, error } = await supabase
    .from('food_log')
    .insert(entry)
    .select()
    .single()

  if (error) throw new Error(error.message)

  // Increment use_count on saved food if it exists
  if (entry.name) {
    await supabase.rpc('increment_food_use_count', { food_name: entry.name }).maybeSingle()
  }

  return data
}

/** Delete a food entry by ID */
export async function deleteFoodEntry(id: string): Promise<void> {
  const { error } = await supabase.from('food_log').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

/** Update a food entry */
export async function updateFoodEntry(
  id: string,
  updates: Partial<FoodEntry>
): Promise<FoodEntry> {
  const { data, error } = await supabase
    .from('food_log')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// ─── Saved / Favourite Foods ─────────────────────────────────────────────────

/** Get all saved foods, ordered by favorites first then use_count */
export async function getSavedFoods(): Promise<SavedFood[]> {
  const { data, error } = await supabase
    .from('saved_foods')
    .select('*')
    .order('is_favorite', { ascending: false })
    .order('use_count', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Search saved foods by name */
export async function searchSavedFoods(query: string): Promise<SavedFood[]> {
  const { data, error } = await supabase
    .from('saved_foods')
    .select('*')
    .ilike('name', `%${query}%`)
    .order('use_count', { ascending: false })
    .limit(20)

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Save a new food to the database */
export async function saveFood(food: Omit<SavedFood, 'id' | 'created_at'>): Promise<SavedFood> {
  const { data, error } = await supabase
    .from('saved_foods')
    .insert(food)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

/** Toggle favorite status */
export async function toggleFavorite(id: string, isFavorite: boolean): Promise<void> {
  const { error } = await supabase
    .from('saved_foods')
    .update({ is_favorite: isFavorite })
    .eq('id', id)

  if (error) throw new Error(error.message)
}

/** Delete a saved food */
export async function deleteSavedFood(id: string): Promise<void> {
  const { error } = await supabase.from('saved_foods').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

// ─── Nutrition totals helper ─────────────────────────────────────────────────

/** Sum nutrition from a list of food entries */
export function sumNutrition(entries: FoodEntry[]) {
  return entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories,
      protein:  acc.protein  + e.protein,
      carbs:    acc.carbs    + e.carbs,
      fat:      acc.fat      + e.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )
}

/** Group food entries by meal type */
export function groupByMeal(entries: FoodEntry[]): Record<MealType, FoodEntry[]> {
  return {
    breakfast: entries.filter(e => e.meal_type === 'breakfast'),
    lunch:     entries.filter(e => e.meal_type === 'lunch'),
    dinner:    entries.filter(e => e.meal_type === 'dinner'),
    snacks:    entries.filter(e => e.meal_type === 'snacks'),
  }
}
