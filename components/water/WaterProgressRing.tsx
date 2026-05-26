import { ProgressRing } from '@/components/ui/Progress'
import { formatWater, progressRatio } from '@/utils/formatters'
import { CHART_COLORS } from '@/constants'

interface WaterProgressRingProps {
  totalMl: number
  goalMl: number
}

export function WaterProgressRing({ totalMl, goalMl }: WaterProgressRingProps) {
  const pct = Math.round(progressRatio(totalMl, goalMl) * 100)
  const remaining = Math.max(0, goalMl - totalMl)

  return (
    <div className="flex flex-col items-center py-6">
      <ProgressRing
        value={pct}
        size={200}
        strokeWidth={14}
        color={CHART_COLORS.water}
      >
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black text-white">{formatWater(totalMl)}</span>
          <span className="text-sm text-white/40">of {formatWater(goalMl)}</span>
          <span className="text-xs text-cyan-400 font-semibold mt-1">{pct}%</span>
        </div>
      </ProgressRing>
      {remaining > 0 ? (
        <p className="text-white/40 text-sm mt-4">{formatWater(remaining)} remaining</p>
      ) : (
        <p className="text-cyan-400 text-sm font-semibold mt-4">🎉 Daily goal reached!</p>
      )}
    </div>
  )
}
