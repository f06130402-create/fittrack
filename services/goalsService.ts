import type { Goals } from '@/types'
import { supabase } from '@/lib/supabase'

/** Fetch the user's goals (always one row) */
export async function getGoals(): Promise<Goals | null> {
  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

/** Save goals — upsert (insert or replace) */
export async function saveGoals(goals: Omit<Goals, 'id' | 'updated_at'>): Promise<Goals> {
  // Always delete existing and insert fresh (single-row table)
  await supabase.from('goals').delete().neq('id', '00000000-0000-0000-0000-000000000000')

  const { data, error } = await supabase
    .from('goals')
    .insert({ ...goals, updated_at: new Date().toISOString() })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}
