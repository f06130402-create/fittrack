'use client'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { DayNutrition } from '@/types'
import { shortDay } from '@/utils/dateUtils'
import { CHART_COLORS } from '@/constants'

interface MacroLineChartProps {
  data: DayNutrition[]
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface-800 border border-white/10 rounded-2xl px-3 py-2 space-y-1">
      <p className="text-xs text-white/40">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="text-xs font-semibold" style={{ color: p.color }}>
          {p.name}: {Math.round(p.value)}g
        </p>
      ))}
    </div>
  )
}

export function MacroLineChart({ data }: MacroLineChartProps) {
  const chartData = data.map(d => ({
    day:     shortDay(d.date),
    Protein: Math.round(d.protein),
    Carbs:   Math.round(d.carbs),
    Fat:     Math.round(d.fat),
  }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
        <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
          formatter={(v: string) => <span style={{ color: 'rgba(255,255,255,0.5)' }}>{v}</span>}
        />
        <Line type="monotone" dataKey="Protein" stroke={CHART_COLORS.protein} strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Carbs"   stroke={CHART_COLORS.carbs}   strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Fat"     stroke={CHART_COLORS.fat}     strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
