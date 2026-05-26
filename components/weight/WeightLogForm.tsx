'use client'
import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { WeightEntry, WeightUnit } from '@/types'
import { today } from '@/utils/dateUtils'

interface WeightLogFormProps {
  unit: WeightUnit
  onLog: (entry: Omit<WeightEntry, 'id' | 'created_at'>) => Promise<void>
}

export function WeightLogForm({ unit, onLog }: WeightLogFormProps) {
  const [weight, setWeight] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  const handle = async () => {
    const val = parseFloat(weight)
    if (!val || val <= 0) return
    setSaving(true)
    await onLog({ date: today(), weight: val, unit, notes })
    setSaving(false)
    setSuccess(true)
    setWeight('')
    setNotes('')
    setTimeout(() => setSuccess(false), 2000)
  }

  return (
    <div className="space-y-3">
      <Input
        label={`Today's weight (${unit})`}
        type="number"
        step="0.1"
        placeholder="75.0"
        suffix={unit}
        value={weight}
        onChange={e => setWeight(e.target.value)}
      />
      <Input
        label="Notes (optional)"
        placeholder="e.g. After morning workout"
        value={notes}
        onChange={e => setNotes(e.target.value)}
      />
      <Button
        fullWidth
        onClick={handle}
        loading={saving}
        disabled={!weight}
      >
        {success ? '✓ Logged!' : 'Log Weight'}
      </Button>
    </div>
  )
}
