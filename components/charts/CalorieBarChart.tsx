'use client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts'
import type { DayNutrition } from '@/types'
import { shortDay } from '@/utils/dateUtils'
import { CHART_COLORS } from '@/constants'

interface CalorieBarChartProps {
  data: DayNutrition[]
  goal: number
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
      <p className="text-sm font-bold text-white">{Math.round(payload[0].value)} kcal</p>
    </div>
  )
}

export function CalorieBarChart({ data, goal }: CalorieBarChartProps) {
  const chartData = data.map(d => ({
    day: shortDay(d.date),
    calories: Math.round(d.calories),
  }))

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
        <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <ReferenceLine y={goal} stroke={CHART_COLORS.calories} strokeDasharray="4 4" strokeOpacity={0.5} />
        <Bar dataKey="calories" radius={[6, 6, 0, 0]}>
          {chartData.map((entry, i) => (
            <Cell
              key={i}
              fill={entry.calories > goal ? '#ef4444' : CHART_COLORS.calories}
              opacity={entry.calories === 0 ? 0.2 : 0.9}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
