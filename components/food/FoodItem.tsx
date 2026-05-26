'use client'
import { Trash2 } from 'lucide-react'
import type { FoodEntry } from '@/types'
import { formatNumber } from '@/utils/formatters'

interface FoodItemProps {
  entry: FoodEntry
  onDelete: (id: string) => void
}

export function FoodItem({ entry, onDelete }: FoodItemProps) {
  return (
    <div className="flex items-center gap-3 py-2.5 px-1 group">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{entry.name}</p>
        <p className="text-xs text-white/40">
          {entry.quantity} {entry.unit} · P:{formatNumber(entry.protein)}g C:{formatNumber(entry.carbs)}g F:{formatNumber(entry.fat)}g
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-sm font-bold text-white">{formatNumber(Math.round(entry.calories))}</span>
        <button
          onClick={() => entry.id && onDelete(entry.id)}
          className="p-1.5 rounded-xl text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}
