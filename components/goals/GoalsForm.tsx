'use client'
import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { Goals, GoalType, ActivityLevel, Gender } from '@/types'
import { ACTIVITY_LABELS, GOAL_LABELS } from '@/constants'
import { calculateAllGoals } from '@/features/goals/goalCalculations'
import { formatNumber } from '@/utils/formatters'

interface GoalsFormProps {
  initial?: Goals | null
  onSave: (input: Parameters<typeof calculateAllGoals>[0]) => Promise<void>
  saving?: boolean
}

type Step = 'profile' | 'goals' | 'preview'

export function GoalsForm({ initial, onSave, saving }: GoalsFormProps) {
  const [step, setStep] = useState<Step>('profile')

  const [form, setForm] = useState({
    current_weight: initial?.current_weight?.toString() ?? '',
    goal_weight:    initial?.goal_weight?.toString()    ?? '',
    height:         initial?.height?.toString()         ?? '',
    age:            initial?.age?.toString()            ?? '',
    gender:         (initial?.gender ?? 'male')         as Gender,
    activity_level: (initial?.activity_level ?? 'very_active') as ActivityLevel,
    goal_type:      (initial?.goal_type ?? 'gain_muscle')       as GoalType,
    weight_unit:    (initial?.weight_unit ?? 'kg') as 'kg' | 'lbs',
  })

  const set = (key: string, val: string) => setForm(p => ({ ...p, [key]: val }))

  const preview = form.current_weight && form.goal_weight && form.height && form.age
    ? calculateAllGoals({
        current_weight: parseFloat(form.current_weight),
        goal_weight:    parseFloat(form.goal_weight),
        height:         parseFloat(form.height),
        age:            parseInt(form.age),
        gender:         form.gender,
        activity_level: form.activity_level,
        goal_type:      form.goal_type,
        weight_unit:    form.weight_unit,
      })
    : null

  const handleSave = async () => {
    if (!preview) return
    await onSave({
      current_weight: parseFloat(form.current_weight),
      goal_weight:    parseFloat(form.goal_weight),
      height:         parseFloat(form.height),
      age:            parseInt(form.age),
      gender:         form.gender,
      activity_level: form.activity_level,
      goal_type:      form.goal_type,
      weight_unit:    form.weight_unit,
    })
  }

  // ── Step 1: Profile ──────────────────────────────────────────────────────────
  if (step === 'profile') return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Your Profile</h2>
        <p className="text-sm text-white/40">Used to calculate your personal targets.</p>
      </div>

      {/* Unit toggle */}
      <div className="flex bg-surface-800 rounded-2xl p-1">
        {(['kg', 'lbs'] as const).map(u => (
          <button key={u} onClick={() => set('weight_unit', u)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
              form.weight_unit === u ? 'bg-brand-500 text-white' : 'text-white/40'
            }`}
          >{u}</button>
        ))}
      </div>

      {/* Gender */}
      <div>
        <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Gender</p>
        <div className="flex gap-3">
          {(['male', 'female'] as const).map(g => (
            <button key={g} onClick={() => set('gender', g)}
              className={`flex-1 py-3 rounded-2xl text-sm font-semibold border transition-all ${
                form.gender === g
                  ? 'bg-brand-500/20 border-brand-500/50 text-brand-400'
                  : 'bg-surface-800 border-white/5 text-white/50'
              }`}
            >
              {g === 'male' ? '👦 Male' : '👧 Female'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input label="Age" type="number" placeholder="17" suffix="yrs"
          value={form.age} onChange={e => set('age', e.target.value)} />
        <Input label="Height" type="number" placeholder="183" suffix="cm"
          value={form.height} onChange={e => set('height', e.target.value)} />
        <Input label={`Current weight`} type="number" step="0.1" placeholder="75.0" suffix={form.weight_unit}
          value={form.current_weight} onChange={e => set('current_weight', e.target.value)} />
        <Input label={`Goal weight`} type="number" step="0.1" placeholder="80.0" suffix={form.weight_unit}
          value={form.goal_weight} onChange={e => set('goal_weight', e.target.value)} />
      </div>

      <Button
        fullWidth size="lg"
        disabled={!form.age || !form.height || !form.current_weight || !form.goal_weight}
        onClick={() => setStep('goals')}
      >
        Next →
      </Button>
    </div>
  )

  // ── Step 2: Goals & Activity ─────────────────────────────────────────────────
  if (step === 'goals') return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Your Goal</h2>
        <p className="text-sm text-white/40">This shapes your calorie and macro targets.</p>
      </div>

      {/* Goal type */}
      <div className="space-y-2">
        {(Object.entries(GOAL_LABELS) as [GoalType, string][]).map(([key, label]) => (
          <button key={key} onClick={() => set('goal_type', key)}
            className={`w-full py-4 px-4 rounded-2xl text-left text-sm font-semibold border transition-all ${
              form.goal_type === key
                ? 'bg-brand-500/20 border-brand-500/50 text-brand-400'
                : 'bg-surface-800 border-white/5 text-white/60 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Activity */}
      <div>
        <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Activity Level</p>
        <div className="space-y-2">
          {(Object.entries(ACTIVITY_LABELS) as [ActivityLevel, string][]).map(([key, label]) => (
            <button key={key} onClick={() => set('activity_level', key)}
              className={`w-full py-3 px-4 rounded-2xl text-left text-sm border transition-all ${
                form.activity_level === key
                  ? 'bg-brand-500/20 border-brand-500/50 text-brand-400 font-semibold'
                  : 'bg-surface-800 border-white/5 text-white/50 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={() => setStep('profile')} className="flex-1">← Back</Button>
        <Button onClick={() => setStep('preview')} className="flex-1">Preview →</Button>
      </div>
    </div>
  )

  // ── Step 3: Preview calculated targets ───────────────────────────────────────
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Your Targets 🎯</h2>
        <p className="text-sm text-white/40">Calculated based on your stats. You can always adjust later.</p>
      </div>

      {preview && (
        <div className="space-y-3">
          {[
            { label: 'Daily Calories',  value: `${formatNumber(preview.calorie_goal)} kcal`, color: '#22c55e' },
            { label: 'Protein',         value: `${preview.protein_goal}g / day`,              color: '#3b82f6' },
            { label: 'Carbs',           value: `${preview.carb_goal}g / day`,                 color: '#f59e0b' },
            { label: 'Fat',             value: `${preview.fat_goal}g / day`,                  color: '#ef4444' },
            { label: 'Water',           value: `${(preview.water_goal / 1000).toFixed(1)}L / day`, color: '#06b6d4' },
          ].map(item => (
            <div key={item.label}
              className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-surface-800 border border-white/5"
            >
              <span className="text-sm text-white/60">{item.label}</span>
              <span className="text-sm font-bold" style={{ color: item.color }}>{item.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="secondary" onClick={() => setStep('goals')} className="flex-1">← Back</Button>
        <Button onClick={handleSave} loading={saving} className="flex-1">Save Goals ✓</Button>
      </div>
    </div>
  )
}
