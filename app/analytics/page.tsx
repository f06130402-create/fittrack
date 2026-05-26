'use client'
import { useEffect, useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Header } from '@/components/layout/Header'
import { CalorieBarChart } from '@/components/charts/CalorieBarChart'
import { MacroLineChart } from '@/components/charts/MacroLineChart'
import { WeightChart } from '@/components/weight/WeightChart'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/ui/Spinner'
import { useGoals } from '@/hooks/useGoals'
import { useWeight } from '@/hooks/useWeight'
import { getFoodLogRange } from '@/services/foodService'
import { getWaterRange, sumWater } from '@/services/waterService'
import type { DayNutrition } from '@/types'
import { lastNDays, daysAgo, today } from '@/utils/dateUtils'
import { formatNumber, formatWater } from '@/utils/formatters'
import { CHART_COLORS } from '@/constants'

export default function AnalyticsPage() {
  const { goals }                             = useGoals()
  const { chartData: weightData, loading: wl } = useWeight(30)

  const [nutrition, setNutrition] = useState<DayNutrition[]>([])
  const [avgWater, setAvgWater]   = useState(0)
  const [loading, setLoading]     = useState(true)

  useEffect(() => {
    async function load() {
      const from = daysAgo(6)
      const to   = today()
      const days = lastNDays(7).reverse()

      const [foodEntries, waterEntries] = await Promise.all([
        getFoodLogRange(from, to),
        getWaterRange(from, to),
      ])

      // Group food by day
      const nutMap: Record<string, DayNutrition> = {}
      for (const d of days) {
        nutMap[d] = { date: d, calories: 0, protein: 0, carbs: 0, fat: 0 }
      }
      for (const e of foodEntries) {
        if (nutMap[e.date]) {
          nutMap[e.date].calories += e.calories
          nutMap[e.date].protein  += e.protein
          nutMap[e.date].carbs    += e.carbs
          nutMap[e.date].fat      += e.fat
        }
      }
      setNutrition(Object.values(nutMap))

      // Average water
      const waterByDay: Record<string, number> = {}
      for (const e of waterEntries) {
        waterByDay[e.date] = (waterByDay[e.date] ?? 0) + e.amount_ml
      }
      const vals = Object.values(waterByDay)
      setAvgWater(vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0)

      setLoading(false)
    }
    load()
  }, [])

  if (loading || wl) return <AppShell><PageLoader /></AppShell>

  const calorieGoal  = goals?.calorie_goal  ?? 2000
  const proteinGoal  = goals?.protein_goal  ?? 150
  const loggedDays   = nutrition.filter(d => d.calories > 0).length
  const avgCals      = loggedDays ? Math.round(nutrition.reduce((s, d) => s + d.calories, 0) / loggedDays) : 0
  const avgProtein   = loggedDays ? Math.round(nutrition.reduce((s, d) => s + d.protein,  0) / loggedDays) : 0

  return (
    <AppShell>
      <Header title="Analytics" subtitle="Your 7-day overview" />

      <div className="px-4 space-y-4 pb-4">
        {/* Summary stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Avg Calories',  value: formatNumber(avgCals),       sub: `goal: ${formatNumber(calorieGoal)}`, color: CHART_COLORS.calories },
            { label: 'Avg Protein',   value: `${avgProtein}g`,            sub: `goal: ${proteinGoal}g`,              color: CHART_COLORS.protein  },
            { label: 'Avg Water',     value: formatWater(avgWater),       sub: `goal: ${formatWater(goals?.water_goal ?? 3000)}`, color: CHART_COLORS.water },
            { label: 'Days Logged',   value: `${loggedDays}/7`,           sub: 'this week',                          color: CHART_COLORS.calories },
          ].map(item => (
            <Card key={item.label} padding="sm" className="flex flex-col gap-1">
              <p className="text-xs text-white/40">{item.label}</p>
              <p className="text-xl font-bold" style={{ color: item.color }}>{item.value}</p>
              <p className="text-xs text-white/25">{item.sub}</p>
            </Card>
          ))}
        </div>

        {/* Calorie chart */}
        <Card>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Calories — 7 Days</p>
          <CalorieBarChart data={nutrition} goal={calorieGoal} />
          <p className="text-xs text-white/25 mt-2 text-center">Dashed line = calorie goal</p>
        </Card>

        {/* Macro chart */}
        <Card>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Macros — 7 Days</p>
          <MacroLineChart data={nutrition} />
        </Card>

        {/* Weight chart */}
        {weightData.length >= 2 && (
          <Card>
            <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Weight — 30 Days</p>
            <WeightChart entries={weightData} goalWeight={goals?.goal_weight ?? 0} />
          </Card>
        )}
      </div>
    </AppShell>
  )
}
