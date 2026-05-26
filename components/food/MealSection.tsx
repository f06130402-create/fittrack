'use client'
import { useState } from 'react'
import { Plus, ChevronDown, ChevronUp } from 'lucide-react'
import type { FoodEntry, MealType } from '@/types'
import { Card } from '@/components/ui/Card'
import { FoodItem } from './FoodItem'
import { formatNumber } from '@/utils/formatters'
import { MEAL_LABELS } from '@/constants'

interface MealSectionProps {
  mealType: MealType
  entries: FoodEntry[]
  onAdd: (mealType: MealType) => void
  onDelete: (id: string) => void
}

export function MealSection({ mealType, entries, onAdd, onDelete }: MealSectionProps) {
  const [expanded, setExpanded] = useState(true)

  const totalCals = entries.reduce((s, e) => s + e.calories, 0)
  const totalProt = entries.reduce((s, e) => s + e.protein, 0)

  return (
    <Card padding="sm">
      {/* Header */}
      <button
        className="flex items-center justify-between w-full px-2 py-1"
        onClick={() => setExpanded(prev => !prev)}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">{MEAL_LABELS[mealType].split(' ')[0]}</span>
          <div>
            <p className="text-sm font-semibold text-white text-left capitalize">{mealType}</p>
            {entries.length > 0 && (
              <p className="text-xs text-white/40">
                {formatNumber(Math.round(totalCals))} kcal · {formatNumber(Math.round(totalProt))}g protein
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={e => { e.stopPropagation(); onAdd(mealType) }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-500/15 hover:bg-brand-500/25 text-brand-400 text-xs font-semibold transition-colors"
          >
            <Plus size={12} />
            Add
          </button>
          {expanded ? <ChevronUp size={16} className="text-white/30" /> : <ChevronDown size={16} className="text-white/30" />}
        </div>
      </button>

      {/* Food items */}
      {expanded && (
        <div className="mt-1 px-2 divide-y divide-white/5">
          {entries.length === 0 ? (
            <p className="text-xs text-white/25 py-3 text-center">Nothing logged yet</p>
          ) : (
            entries.map(entry => (
              <FoodItem key={entry.id} entry={entry} onDelete={onDelete} />
            ))
          )}
        </div>
      )}
    </Card>
  )
}
