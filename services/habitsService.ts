import type { Habit, HabitCompletion, HabitWithCompletion, DailyLog } from '@/types'
import { supabase } from '@/lib/supabase'
import { today, lastNDays } from '@/utils/dateUtils'

// ─── Habits CRUD ─────────────────────────────────────────────────────────────

export async function getHabits(): Promise<Habit[]> {
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function createHabit(habit: Omit<Habit, 'id' | 'created_at'>): Promise<Habit> {
  const { data, error } = await supabase
    .from('habits')
    .insert(habit)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function deleteHabit(id: string): Promise<void> {
  const { error } = await supabase.from('habits').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

// ─── Completions ─────────────────────────────────────────────────────────────

/** Get habits with today's completion status and streak */
export async function getHabitsWithStatus(date = today()): Promise<HabitWithCompletion[]> {
  const [habits, completions] = await Promise.all([
    getHabits(),
    getCompletionsForDate(date),
  ])

  const completedIds = new Set(completions.map(c => c.habit_id))

  return Promise.all(
    habits.map(async habit => ({
      ...habit,
      completed_today: completedIds.has(habit.id!),
      streak: await calculateStreak(habit.id!),
    }))
  )
}

export async function getCompletionsForDate(date: string): Promise<HabitCompletion[]> {
  const { data, error } = await supabase
    .from('habit_completions')
    .select('*')
    .eq('date', date)

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function toggleHabitCompletion(
  habitId: string,
  date: string,
  completed: boolean
): Promise<void> {
  if (completed) {
    await supabase
      .from('habit_completions')
      .insert({ habit_id: habitId, date })
  } else {
    await supabase
      .from('habit_completions')
      .delete()
      .eq('habit_id', habitId)
      .eq('date', date)
  }
}

/** Calculate streak for a habit (consecutive days completed) */
export async function calculateStreak(habitId: string): Promise<number> {
  const days = lastNDays(60) // Check last 60 days
  const { data } = await supabase
    .from('habit_completions')
    .select('date')
    .eq('habit_id', habitId)
    .in('date', days)

  if (!data || data.length === 0) return 0

  const completedDates = new Set(data.map(c => c.date))
  let streak = 0

  for (const day of days) {
    if (completedDates.has(day)) {
      streak++
    } else {
      break
    }
  }

  return streak
}

// ─── Daily Notes / Check-in ───────────────────────────────────────────────────

export async function getDailyLog(date: string): Promise<DailyLog | null> {
  const { data, error } = await supabase
    .from('daily_log')
    .select('*')
    .eq('date', date)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

export async function saveDailyLog(log: Omit<DailyLog, 'id' | 'created_at'>): Promise<DailyLog> {
  const { data, error } = await supabase
    .from('daily_log')
    .upsert({ ...log }, { onConflict: 'date' })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}
