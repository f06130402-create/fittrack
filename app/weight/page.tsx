'use client'
import { AppShell } from '@/components/layout/AppShell'
import { Header } from '@/components/layout/Header'
import { WeightLogForm } from '@/components/weight/WeightLogForm'
import { WeightChart } from '@/components/weight/WeightChart'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/ui/Spinner'
import { useWeight } from '@/hooks/useWeight'
import { useGoals } from '@/hooks/useGoals'
import { formatWeight } from '@/utils/formatters'
import { formatRelativeDate } from '@/utils/dateUtils'
import { TrendingUp, TrendingDown, Minus, Trash2 } from 'lucide-react'

export default function WeightPage() {
  const { goals, loading: goalsLoading }                                     = useGoals()
  const { entries, latest, weeklyChange, chartData, loading, log, remove }   = useWeight(30)

  if (loading || goalsLoading) return <AppShell><PageLoader /></AppShell>

  const unit        = goals?.weight_unit ?? 'kg'
  const goalWeight  = goals?.goal_weight ?? 0

  const TrendIcon = (weeklyChange ?? 0) > 0.1 ? TrendingUp : (weeklyChange ?? 0) < -0.1 ? TrendingDown : Minus
  const trendColor = weeklyChange === null ? 'text-white/40'
    : weeklyChange > 0 ? 'text-green-400' : weeklyChange < 0 ? 'text-red-400' : 'text-white/40'

  return (
    <AppShell>
      <Header title="Weight" subtitle="Track your progress" />
      <div className="px-4 space-y-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          <Card padding="sm" className="flex flex-col items-center gap-1">
            <p className="text-xs text-white/40">Current</p>
            <p className="text-lg font-bold text-white">{latest ? formatWeight(latest.weight, unit) : '—'}</p>
          </Card>
          <Card padding="sm" className="flex flex-col items-center gap-1">
            <p className="text-xs text-white/40">Goal</p>
            <p className="text-lg font-bold text-brand-400">{formatWeight(goalWeight, unit)}</p>
          </Card>
          <Card padding="sm" className="flex flex-col items-center gap-1">
            <p className="text-xs text-white/40">This week</p>
            <div className={`flex items-center gap-1 ${trendColor}`}>
              <TrendIcon size={14} />
              <p className="text-lg font-bold">
                {weeklyChange !== null ? `${weeklyChange > 0 ? '+' : ''}${weeklyChange}` : '—'}
              </p>
            </div>
          </Card>
        </div>
        <Card>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Last 30 Days</p>
          <WeightChart entries={chartData} goalWeight={goalWeight} />
        </Card>
        <Card>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Log Weight</p>
          <WeightLogForm unit={unit} onLog={async (entry) => { await log(entry) }} />
        </Card>
        <Card>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">History</p>
          {entries.length === 0 ? (
            <p className="text-white/25 text-sm text-center py-4">No entries yet</p>
          ) : (
            <div className="space-y-1">
              {entries.map((entry, i) => {
                const prev = entries[i + 1]
                const diff = prev ? entry.weight - prev.weight : null
                return (
                  <div key={entry.id} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0 group">
                    <div>
                      <p className="text-sm font-semibold text-white">{formatWeight(entry.weight, unit)}</p>
                      <p className="text-xs text-white/30">{formatRelativeDate(entry.date)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {diff !== null && (
                        <span className={`text-xs font-medium ${diff > 0 ? 'text-green-400' : diff < 0 ? 'text-red-400' : 'text-white/30'}`}>
                          {diff > 0 ? '+' : ''}{diff.toFixed(1)}{unit}
                        </span>
                      )}
                      <button
                        onClick={() => entry.id && remove(entry.id)}
                        className="p-1.5 rounded-xl text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>
    </AppShell>
  )
}
