'use client'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { ProgressRing } from '@/components/ui/Progress'
import { formatWater, progressRatio } from '@/utils/formatters'
import { CHART_COLORS } from '@/constants'
import { Droplets } from 'lucide-react'

interface WaterWidgetProps {
  totalMl: number
  goalMl: number
}

export function WaterWidget({ totalMl, goalMl }: WaterWidgetProps) {
  const pct = Math.round(progressRatio(totalMl, goalMl) * 100)

  return (
    <Link href="/water">
      <Card className="flex items-center gap-4 hover:bg-surface-700 transition-colors cursor-pointer">
        <ProgressRing value={pct} size={72} strokeWidth={6} color={CHART_COLORS.water}>
          <Droplets size={20} className="text-cyan-400" />
        </ProgressRing>
        <div>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-0.5">Water</p>
          <p className="text-xl font-bold text-white">{formatWater(totalMl)}</p>
          <p className="text-xs text-white/40">of {formatWater(goalMl)} goal · {pct}%</p>
        </div>
      </Card>
    </Link>
  )
}
