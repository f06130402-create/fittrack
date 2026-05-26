'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import type { WeightEntry } from '@/types'
import { shortDay, formatDate } from '@/utils/dateUtils'
import { CHART_COLORS } from '@/constants'

interface WeightChartProps {
  entries: WeightEntry[]  // Sorted oldest→newest
  goalWeight: number
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface-800 border border-white/10 rounded-2xl px-3 py-2">
      <p className="text-xs text-white/40">{label}</p>
      <p className="text-sm font-bold text-white">{payload[0].value} kg</p>
    </div>
  )
}

export function WeightChart({ entries, goalWeight }: WeightChartProps) {
  if (entries.length < 2) {
    return (
      <div className="flex items-center justify-center h-40 text-white/30 text-sm">
        Log at least 2 entries to see your chart
      </div>
    )
  }

  const data = entries.map(e => ({
    date: shortDay(e.date),
    weight: e.weight,
  }))

  const weights = entries.map(e => e.weight)
  const min = Math.min(...weights, goalWeight) - 1
  const max = Math.max(...weights, goalWeight) + 1

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
        <XAxis
          dataKey="date"
          tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[min, max]}
          tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine
          y={goalWeight}
          stroke={CHART_COLORS.calories}
          strokeDasharray="4 4"
          strokeOpacity={0.5}
        />
        <Line
          type="monotone"
          dataKey="weight"
          stroke={CHART_COLORS.weight}
          strokeWidth={2.5}
          dot={{ fill: CHART_COLORS.weight, strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
