import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/Progress'
import { formatNumber, progressRatio } from '@/utils/formatters'
import { CHART_COLORS } from '@/constants'

interface CalorieSummaryProps {
  eaten: number
  goal: number
}

export function CalorieSummary({ eaten, goal }: CalorieSummaryProps) {
  const remaining = goal - eaten
  const ratio = progressRatio(eaten, goal)
  const pct = Math.round(ratio * 100)
  const over = eaten > goal

  return (
    <Card variant="elevated" className="bg-gradient-to-br from-surface-800 to-surface-850">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-1">Calories Today</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-white">{formatNumber(Math.round(eaten))}</span>
            <span className="text-white/40 text-sm">/ {formatNumber(goal)} kcal</span>
          </div>
        </div>
        <div className={`text-right ${over ? 'text-red-400' : 'text-brand-400'}`}>
          <p className="text-xs text-white/40 uppercase tracking-wider mb-1">
            {over ? 'Over' : 'Left'}
          </p>
          <p className="text-xl font-bold">
            {over ? '+' : ''}{formatNumber(Math.abs(Math.round(remaining)))}
          </p>
        </div>
      </div>

      <ProgressBar
        value={pct}
        color={over ? '#ef4444' : CHART_COLORS.calories}
        height="lg"
      />

      <div className="flex justify-between mt-2">
        <span className="text-xs text-white/30">{pct}% of goal</span>
        {over && <span className="text-xs text-red-400 font-medium">Over budget!</span>}
      </div>
    </Card>
  )
}
