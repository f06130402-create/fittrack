'use client'
import { AppShell } from '@/components/layout/AppShell'
import { Header } from '@/components/layout/Header'
import { WaterProgressRing } from '@/components/water/WaterProgressRing'
import { QuickAddButtons } from '@/components/water/QuickAddButtons'
import { Card } from '@/components/ui/Card'
import { PageLoader } from '@/components/ui/Spinner'
import { useWater } from '@/hooks/useWater'
import { useGoals } from '@/hooks/useGoals'
import { today } from '@/utils/dateUtils'
import { formatWater } from '@/utils/formatters'
import { Trash2 } from 'lucide-react'
import { format, parseISO } from 'date-fns'

export default function WaterPage() {
  const date = today()
  const { goals }                          = useGoals()
  const { entries, total, loading, add, remove } = useWater(date)

  const goalMl = goals?.water_goal ?? 3000

  if (loading) return <AppShell><PageLoader /></AppShell>

  return (
    <AppShell>
      <Header title="Water" subtitle="Stay hydrated 💧" />

      <div className="px-4 space-y-4 pb-4">
        {/* Progress ring */}
        <Card padding="none" className="overflow-hidden">
          <WaterProgressRing totalMl={total} goalMl={goalMl} />
        </Card>

        {/* Quick add */}
        <Card>
          <QuickAddButtons onAdd={async (ml) => { await add(ml) }} />
        </Card>

        {/* Today's log */}
        <Card>
          <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Today's Log</p>
          {entries.length === 0 ? (
            <p className="text-white/25 text-sm text-center py-4">No water logged yet today</p>
          ) : (
            <div className="space-y-1">
              {[...entries].reverse().map(entry => (
                <div key={entry.id} className="flex items-center justify-between py-2 group">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">💧</span>
                    <div>
                      <p className="text-sm font-semibold text-white">{formatWater(entry.amount_ml)}</p>
                      <p className="text-xs text-white/30">
                        {entry.created_at
                          ? format(parseISO(entry.created_at), 'h:mm a')
                          : ''}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => entry.id && remove(entry.id)}
                    className="p-2 rounded-xl text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </AppShell>
  )
}
