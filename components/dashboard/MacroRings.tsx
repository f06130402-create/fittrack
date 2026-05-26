import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/Progress'
import { formatGrams, progressRatio } from '@/utils/formatters'
import { CHART_COLORS } from '@/constants'

interface MacroRingsProps {
  protein: number;  proteinGoal: number
  carbs: number;    carbGoal: number
  fat: number;      fatGoal: number
}

interface MacroRowProps {
  label: string
  value: number
  goal: number
  color: string
  emoji: string
}

function MacroRow({ label, value, goal, color, emoji }: MacroRowProps) {
  const pct = Math.round(progressRatio(value, goal) * 100)
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-sm">{emoji}</span>
          <span className="text-sm font-medium text-white/70">{label}</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-bold text-white">{formatGrams(value)}</span>
          <span className="text-xs text-white/30">/ {formatGrams(goal)}</span>
        </div>
      </div>
      <ProgressBar value={pct} color={color} height="sm" />
    </div>
  )
}

export function MacroRings({ protein, proteinGoal, carbs, carbGoal, fat, fatGoal }: MacroRingsProps) {
  return (
    <Card>
      <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Macros</p>
      <div className="flex flex-col gap-3">
        <MacroRow label="Protein" value={protein} goal={proteinGoal} color={CHART_COLORS.protein}  emoji="🥩" />
        <MacroRow label="Carbs"   value={carbs}   goal={carbGoal}    color={CHART_COLORS.carbs}    emoji="🌾" />
        <MacroRow label="Fat"     value={fat}      goal={fatGoal}     color={CHART_COLORS.fat}      emoji="🥑" />
      </div>
    </Card>
  )
}
