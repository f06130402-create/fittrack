'use client'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/Progress'
import { formatWeight, progressRatio } from '@/utils/formatters'
import type { WeightUnit } from '@/types'
import { TrendingDown, TrendingUp, Minus } from 'lucide-react'

interface WeightWidgetProps {
  currentWeight: number | null
  goalWeight: number
  startWeight: number
  unit: WeightUnit
}

export function WeightWidget({ currentWeight, goalWeight, startWeight, unit }: WeightWidgetProps) {
  if (!currentWeight) {
    return (
      <Link href="/weight">
        <Card className="hover:bg-surface-700 transition-colors cursor-pointer">
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Weight</p>
          <p className="text-white/50 text-sm">Tap to log today's weight →</p>
        </Card>
      </Link>
    )
  }

  const diff = currentWeight - goalWeight
  const isLosing = goalWeight < startWeight
  const totalChange = Math.abs(startWeight - goalWeight)
  const achieved = isLosing
    ? Math.max(0, startWeight - currentWeight)
    : Math.max(0, currentWeight - startWeight)

  const pct = Math.round(progressRatio(achieved, totalChange) * 100)
  const toGo = Math.abs(currentWeight - goalWeight)

  const TrendIcon = diff > 0.1 ? TrendingUp : diff < -0.1 ? TrendingDown : Minus
  const trendColor = isLosing
    ? diff < 0 ? 'text-brand-400' : 'text-red-400'
    : diff > 0 ? 'text-brand-400' : 'text-red-400'

  return (
    <Link href="/weight">
      <Card className="hover:bg-surface-700 transition-colors cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-0.5">Weight</p>
            <p className="text-2xl font-bold text-white">{formatWeight(currentWeight, unit)}</p>
            <p className="text-xs text-white/40">Goal: {formatWeight(goalWeight, unit)}</p>
          </div>
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <TrendIcon size={16} />
            <span className="text-sm font-semibold">{toGo.toFixed(1)}{unit} to go</span>
          </div>
        </div>
        <ProgressBar value={pct} color="#a855f7" height="sm" />
        <p className="text-xs text-white/30 mt-1.5">{pct}% to goal</p>
      </Card>
    </Link>
  )
}
