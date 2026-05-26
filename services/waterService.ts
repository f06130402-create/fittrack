import type { WaterEntry } from '@/types'
import { supabase } from '@/lib/supabase'

/** Get water entries for a specific date */
export async function getWaterLog(date: string): Promise<WaterEntry[]> {
  const { data, error } = await supabase
    .from('water_log')
    .select('*')
    .eq('date', date)
    .order('created_at', { ascending: true })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Get water totals for a date range */
export async function getWaterRange(from: string, to: string): Promise<WaterEntry[]> {
  const { data, error } = await supabase
    .from('water_log')
    .select('*')
    .gte('date', from)
    .lte('date', to)
    .order('date', { ascending: true })

  if (error) throw new Error(error.message)
  return data ?? []
}

/** Add a water entry */
export async function addWater(date: string, amount_ml: number): Promise<WaterEntry> {
  const { data, error } = await supabase
    .from('water_log')
    .insert({ date, amount_ml })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

/** Delete a water entry */
export async function deleteWater(id: string): Promise<void> {
  const { error } = await supabase.from('water_log').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

/** Sum total water for a day */
export function sumWater(entries: WaterEntry[]): number {
  return entries.reduce((sum, e) => sum + e.amount_ml, 0)
}
