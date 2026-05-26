import type { WeightEntry } from '@/types'
import { supabase } from '@/lib/supabase'

/** Get all weight entries ordered by date */
export async function getWeightLog(limit = 30): Promise<WeightEntry[]> {
  const { data, error } = await supabase
    .from('weight_log')
    .select('*')
    .order('date', { ascending: false })
    .limit(limit)

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Get weight entries for a date range */
export async function getWeightRange(from: string, to: string): Promise<WeightEntry[]> {
  const { data, error } = await supabase
    .from('weight_log')
    .select('*')
    .gte('date', from)
    .lte('date', to)
    .order('date', { ascending: true })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Log or update today's weight (upsert by date) */
export async function logWeight(entry: Omit<WeightEntry, 'id' | 'created_at'>): Promise<WeightEntry> {
  const { data, error } = await supabase
    .from('weight_log')
    .upsert({ ...entry }, { onConflict: 'date' })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

/** Delete a weight entry */
export async function deleteWeight(id: string): Promise<void> {
  const { error } = await supabase.from('weight_log').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

/** Calculate weekly weight change */
export function weeklyWeightChange(entries: WeightEntry[]): number | null {
  if (entries.length < 2) return null
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date))
  const oldest = sorted[0].weight
  const newest = sorted[sorted.length - 1].weight
  return parseFloat((newest - oldest).toFixed(2))
}
