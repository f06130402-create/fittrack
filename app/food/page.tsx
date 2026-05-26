'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Header } from '@/components/layout/Header'
import { MealSection } from '@/components/food/MealSection'
import { AddFoodModal } from '@/components/food/AddFoodModal'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/ui/Spinner'
import { useFood } from '@/hooks/useFood'
import { useGoals } from '@/hooks/useGoals'
import type { MealType } from '@/types'
import { today } from '@/utils/dateUtils'
import { formatNumber, progressRatio } from '@/utils/formatters'
import { MEAL_TYPES, CHART_COLORS } from '@/constants'

export default function FoodPage() {
  const date = today()
  const { goals } = useGoals()
  const { byMeal, totals, savedFoods, loading, addFood, removeFood, addToFavorites, search } = useFood(date)

  const [modalOpen, setModalOpen]       = useState(false)
  const [activeMeal, setActiveMeal]     = useState<MealType>('breakfast')

  const openAdd = (meal: MealType) => {
    setActiveMeal(meal)
    setModalOpen(true)
  }

  if (loading) return <AppShell><PageLoader /></AppShell>

  const calorieGoal = goals?.calorie_goal ?? 2000

  return (
    <AppShell>
      <Header title="Food Log" subtitle="Track your meals" />

      <div className="px-4 space-y-3 pb-4">
        {/* Daily summary bar */}
        <Card className="flex items-center justify-between">
          {[
            { label: 'Calories', value: formatNumber(Math.round(totals.calories)), sub: `/ ${formatNumber(calorieGoal)}`, color: CHART_COLORS.calories },
            { label: 'Protein',  value: `${Math.round(totals.protein)}g`,  sub: `/ ${goals?.protein_goal ?? 0}g`, color: CHART_COLORS.protein },
            { label: 'Carbs',    value: `${Math.round(totals.carbs)}g`,    sub: `/ ${goals?.carb_goal ?? 0}g`,    color: CHART_COLORS.carbs },
            { label: 'Fat',      value: `${Math.round(totals.fat)}g`,      sub: `/ ${goals?.fat_goal ?? 0}g`,     color: CHART_COLORS.fat },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center gap-0.5">
              <span className="text-xs text-white/40">{item.label}</span>
              <span className="text-sm font-bold" style={{ color: item.color }}>{item.value}</span>
              <span className="text-xs text-white/25">{item.sub}</span>
            </div>
          ))}
        </Card>

        {/* Meal sections */}
        {MEAL_TYPES.map(meal => (
          <MealSection
            key={meal}
            mealType={meal}
            entries={byMeal[meal]}
            onAdd={openAdd}
            onDelete={removeFood}
          />
        ))}
      </div>

      <AddFoodModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        mealType={activeMeal}
        date={date}
        savedFoods={savedFoods}
        onAdd={async (entry) => { await addFood(entry) }}
        onSearch={search}
        onSaveFood={async (food) => { await addToFavorites(food) }}
      />
    </AppShell>
  )
}
