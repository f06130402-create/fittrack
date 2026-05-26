'use client'
import { useState, useEffect, useCallback } from 'react'
import type { Goals } from '@/types'
import { getGoals, saveGoals } from '@/services/goalsService'
import { calculateAllGoals } from '@/features/goals/goalCalculations'

export function useGoals() {
  const [goals, setGoals]     = useState<Goals | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const fetchGoals = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getGoals()
      setGoals(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load goals')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchGoals()
  }, [fetchGoals])

  const updateGoals = useCallback(async (
    input: Parameters<typeof calculateAllGoals>[0]
  ) => {
    try {
      setSaving(true)
      setError(null)
      const calculated = calculateAllGoals(input)
      const saved = await saveGoals(calculated)
      setGoals(saved)
      return saved
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save goals')
      throw e
    } finally {
      setSaving(false)
    }
  }, [])

  return { goals, loading, saving, error, updateGoals, refetch: fetchGoals }
}
