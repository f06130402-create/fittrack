'use client'
import { useState, useEffect } from 'react'
import type { DailyLog } from '@/types'
import { Button } from '@/components/ui/Button'
import { MOOD_LABELS, ENERGY_LABELS } from '@/constants'
import { today } from '@/utils/dateUtils'

interface DailyNoteProps {
  log: DailyLog | null
  onSave: (log: Omit<DailyLog, 'id' | 'created_at'>) => Promise<void>
}

export function DailyNote({ log, onSave }: DailyNoteProps) {
  const [notes, setNotes]   = useState(log?.notes ?? '')
  const [mood, setMood]     = useState<number>(log?.mood ?? 3)
  const [energy, setEnergy] = useState<number>(log?.energy_level ?? 3)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved]   = useState(false)

  useEffect(() => {
    setNotes(log?.notes ?? '')
    setMood(log?.mood ?? 3)
    setEnergy(log?.energy_level ?? 3)
  }, [log])

  const handle = async () => {
    setSaving(true)
    await onSave({ date: today(), notes, mood: mood as DailyLog['mood'], energy_level: energy as DailyLog['energy_level'] })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-4">
      {/* Mood */}
      <div>
        <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Mood</p>
        <div className="flex gap-2">
          {[1,2,3,4,5].map(v => (
            <button
              key={v}
              onClick={() => setMood(v)}
              className={`flex-1 py-2.5 rounded-2xl text-xl transition-all ${
                mood === v ? 'bg-brand-500/20 scale-110' : 'bg-surface-800 opacity-50'
              }`}
            >
              {MOOD_LABELS[v]}
            </button>
          ))}
        </div>
      </div>

      {/* Energy */}
      <div>
        <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Energy</p>
        <div className="flex gap-2">
          {[1,2,3,4,5].map(v => (
            <button
              key={v}
              onClick={() => setEnergy(v)}
              className={`flex-1 py-2.5 rounded-2xl text-xl transition-all ${
                energy === v ? 'bg-brand-500/20 scale-110' : 'bg-surface-800 opacity-50'
              }`}
            >
              {ENERGY_LABELS[v]}
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Notes</p>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="How was your day? Any wins or struggles?"
          rows={4}
          className="w-full bg-surface-800 border border-white/10 rounded-2xl px-4 py-3 text-white text-sm placeholder-white/30 resize-none focus:outline-none focus:border-brand-500/50"
        />
      </div>

      <Button fullWidth onClick={handle} loading={saving}>
        {saved ? '✓ Saved!' : 'Save Check-in'}
      </Button>
    </div>
  )
}
