'use client'
import { AppShell } from '@/components/layout/AppShell'
import { Header } from '@/components/layout/Header'
import { CalorieSummary } from '@/components/dashboard/CalorieSummary'
import { MacroRings } from '@/components/dashboard/MacroRings'
import { WaterWidget } from '@/components/dashboard/WaterWidget'
import { WeightWidget } from '@/components/dashboard/WeightWidget'
import { PageLoader } from '@/components/ui/Spinner'
import { useGoals } from '@/hooks/useGoals'
import { useFood } from '@/hooks/useFood'
import { useWater } from '@/hooks/useWater'
import { useWeight } from '@/hooks/useWeight'
import { today } from '@/utils/dateUtils'
import Link from 'next/link'

export default function DashboardPage() {
  const { goals, loading: goalsLoading } = useGoals()
  const { totals, loading: foodLoading }  = useFood(today())
  const { total: waterMl, loading: waterLoading } = useWater(today())
  const { latest: latestWeight }          = useWeight(7)

  const loading = goalsLoading || foodLoading || waterLoading

  // First time — no goals set
  if (!goalsLoading && !goals) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center gap-6">
          <div className="text-6xl">💪</div>
          <div>
            <h1 className="text-3xl font-black text-white mb-2">Welcome to FitTrack</h1>
            <p className="text-white/50 text-sm leading-relaxed">
              Set up your goals first and we'll calculate your daily calorie and macro targets automatically.
            </p>
          </div>
          <Link
            href="/goals"
            className="w-full py-4 rounded-3xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-base transition-colors text-center"
          >
            Set Up My Goals →
          </Link>
        </div>
      </AppShell>
    )
  }

  if (loading) return <AppShell><PageLoader /></AppShell>

  const g = goals!

  return (
    <AppShell>
      <Header title="Dashboard" showSettings />

      <div className="px-4 space-y-3 pb-4">
        {/* Calories */}
        <CalorieSummary
          eaten={totals.calories}
          goal={g.calorie_goal}
        />

        {/* Macros */}
        <MacroRings
          protein={totals.protein}   proteinGoal={g.protein_goal}
          carbs={totals.carbs}       carbGoal={g.carb_goal}
          fat={totals.fat}           fatGoal={g.fat_goal}
        />

        {/* Water */}
        <WaterWidget
          totalMl={waterMl}
          goalMl={g.water_goal}
        />

        {/* Weight */}
        <WeightWidget
          currentWeight={latestWeight?.weight ?? null}
          goalWeight={g.goal_weight}
          startWeight={g.current_weight}
          unit={g.weight_unit}
        />

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link href="/food"
            className="flex flex-col items-center gap-2 py-5 rounded-3xl bg-surface-800 border border-white/5 hover:border-white/15 transition-colors"
          >
            <span className="text-2xl">🍽️</span>
            <span className="text-sm font-semibold text-white/70">Log Food</span>
          </Link>
          <Link href="/habits"
            className="flex flex-col items-center gap-2 py-5 rounded-3xl bg-surface-800 border border-white/5 hover:border-white/15 transition-colors"
          >
            <span className="text-2xl">✅</span>
            <span className="text-sm font-semibold text-white/70">Habits</span>
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
