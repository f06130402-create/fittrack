'use client'
import { useState, useEffect, useCallback } from 'react'
import type { FoodEntry, SavedFood, MealType } from '@/types'
import {
  getFoodLog,
  addFoodEntry,
  deleteFoodEntry,
  getSavedFoods,
  searchSavedFoods,
  saveFood,
  toggleFavorite,
  sumNutrition,
  groupByMeal,
} from '@/services/foodService'
import { today } from '@/utils/dateUtils'

export function useFood(date = today()) {
  const [entries, setEntries]       = useState<FoodEntry[]>([])
  const [savedFoods, setSavedFoods] = useState<SavedFood[]>([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState<string | null>(null)

  const fetchLog = useCallback(async () => {
    try {
      setLoading(true)
      const [log, saved] = await Promise.all([getFoodLog(date), getSavedFoods()])
      setEntries(log)
      setSavedFoods(saved)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load food log')
    } finally {
      setLoading(false)
    }
  }, [date])

  useEffect(() => { fetchLog() }, [fetchLog])

  const addFood = useCallback(async (entry: Omit<FoodEntry, 'id' | 'created_at'>) => {
    const added = await addFoodEntry(entry)
    setEntries(prev => [...prev, added])
    return added
  }, [])

  const removeFood = useCallback(async (id: string) => {
    await deleteFoodEntry(id)
    setEntries(prev => prev.filter(e => e.id !== id))
  }, [])

  const addToFavorites = useCallback(async (food: Omit<SavedFood, 'id' | 'created_at'>) => {
    const saved = await saveFood(food)
    setSavedFoods(prev => [saved, ...prev])
    return saved
  }, [])

  const toggleFav = useCallback(async (id: string, isFav: boolean) => {
    await toggleFavorite(id, isFav)
    setSavedFoods(prev => prev.map(f => f.id === id ? { ...f, is_favorite: isFav } : f))
  }, [])

  const search = useCallback(async (query: string) => {
    if (!query.trim()) return savedFoods
    return searchSavedFoods(query)
  }, [savedFoods])

  const totals   = sumNutrition(entries)
  const byMeal   = groupByMeal(entries)

  return {
    entries, savedFoods, loading, error,
    totals, byMeal,
    addFood, removeFood, addToFavorites, toggleFav, search,
    refetch: fetchLog,
  }
}
