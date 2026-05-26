'use client'
import { useState, useEffect, useCallback } from 'react'
import type { WaterEntry } from '@/types'
import { getWaterLog, addWater, deleteWater, sumWater } from '@/services/waterService'
import { today } from '@/utils/dateUtils'

export function useWater(date = today()) {
  const [entries, setEntries] = useState<WaterEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  const fetchLog = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getWaterLog(date)
      setEntries(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load water log')
    } finally {
      setLoading(false)
    }
  }, [date])

  useEffect(() => { fetchLog() }, [fetchLog])

  const add = useCallback(async (amount_ml: number) => {
    const entry = await addWater(date, amount_ml)
    setEntries(prev => [...prev, entry])
    return entry
  }, [date])

  const remove = useCallback(async (id: string) => {
    await deleteWater(id)
    setEntries(prev => prev.filter(e => e.id !== id))
  }, [])

  const total = sumWater(entries)

  return { entries, total, loading, error, add, remove, refetch: fetchLog }
}
