'use client'
import { useState, useEffect, useCallback } from 'react'
import type { HabitWithCompletion, DailyLog, Habit } from '@/types'
import {
  getHabitsWithStatus,
  toggleHabitCompletion,
  createHabit,
  deleteHabit,
  getDailyLog,
  saveDailyLog,
} from '@/services/habitsService'
import { today } from '@/utils/dateUtils'

export function useHabits(date = today()) {
  const [habits, setHabits]       = useState<HabitWithCompletion[]>([])
  const [dailyLog, setDailyLog]   = useState<DailyLog | null>(null)
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true)
      const [h, d] = await Promise.all([getHabitsWithStatus(date), getDailyLog(date)])
      setHabits(h)
      setDailyLog(d)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load habits')
    } finally {
      setLoading(false)
    }
  }, [date])

  useEffect(() => { fetchAll() }, [fetchAll])

  const toggle = useCallback(async (habitId: string, completed: boolean) => {
    // Optimistic update
    setHabits(prev =>
      prev.map(h =>
        h.id === habitId
          ? { ...h, completed_today: completed, streak: completed ? h.streak + 1 : Math.max(0, h.streak - 1) }
          : h
      )
    )
    await toggleHabitCompletion(habitId, date, completed)
  }, [date])

  const addHabit = useCallback(async (habit: Omit<Habit, 'id' | 'created_at'>) => {
    await createHabit(habit)
    await fetchAll()
  }, [fetchAll])

  const removeHabit = useCallback(async (id: string) => {
    await deleteHabit(id)
    setHabits(prev => prev.filter(h => h.id !== id))
  }, [])

  const saveNote = useCallback(async (log: Omit<DailyLog, 'id' | 'created_at'>) => {
    const saved = await saveDailyLog(log)
    setDailyLog(saved)
    return saved
  }, [])

  const completedCount = habits.filter(h => h.completed_today).length

  return {
    habits, dailyLog, loading, error,
    completedCount, totalHabits: habits.length,
    toggle, addHabit, removeHabit, saveNote,
    refetch: fetchAll,
  }
}
