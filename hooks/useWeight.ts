'use client'
import { useState, useEffect, useCallback } from 'react'
import type { WeightEntry } from '@/types'
import { getWeightLog, logWeight, deleteWeight, weeklyWeightChange } from '@/services/weightService'

export function useWeight(limit = 30) {
  const [entries, setEntries] = useState<WeightEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  const fetchLog = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getWeightLog(limit)
      setEntries(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load weight log')
    } finally {
      setLoading(false)
    }
  }, [limit])

  useEffect(() => { fetchLog() }, [fetchLog])

  const log = useCallback(async (entry: Omit<WeightEntry, 'id' | 'created_at'>) => {
    const saved = await logWeight(entry)
    setEntries(prev => {
      const filtered = prev.filter(e => e.date !== saved.date)
      return [saved, ...filtered].sort((a, b) => b.date.localeCompare(a.date))
    })
    return saved
  }, [])

  const remove = useCallback(async (id: string) => {
    await deleteWeight(id)
    setEntries(prev => prev.filter(e => e.id !== id))
  }, [])

  const latest       = entries[0] ?? null
  const weeklyChange = weeklyWeightChange(entries.slice(0, 7))
  // For chart: reverse so oldest is first
  const chartData    = [...entries].reverse()

  return { entries, latest, weeklyChange, chartData, loading, error, log, remove, refetch: fetchLog }
}
