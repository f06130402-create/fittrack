'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { Header } from '@/components/layout/Header'
import { HabitGrid } from '@/components/habits/HabitGrid'
import { DailyNote } from '@/components/habits/DailyNote'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { PageLoader } from '@/components/ui/Spinner'
import { useHabits } from '@/hooks/useHabits'
import { today } from '@/utils/dateUtils'
import { DEFAULT_HABITS } from '@/constants'
import { Plus } from 'lucide-react'

const EMOJI_OPTIONS = ['🏋️','💧','🥩','😴','🚫','🧘','📚','🏃','🥗','💊','🧴','🌅']

export default function HabitsPage() {
  const date = today()
  const { habits, dailyLog, loading, completedCount, toggle, addHabit, removeHabit, saveNote } = useHabits(date)

  const [addModalOpen, setAddModalOpen] = useState(false)
  const [habitName, setHabitName]       = useState('')
  const [habitIcon, setHabitIcon]       = useState('⭐')
  const [habitColor, setHabitColor]     = useState('#22c55e')
  const [tab, setTab] = useState<'habits' | 'checkin'>('habits')

  const handleAddHabit = async () => {
    if (!habitName.trim()) return
    await addHabit({ name: habitName, icon: habitIcon, color: habitColor, sort_order: habits.length })
    setHabitName('')
    setAddModalOpen(false)
  }

  const seedDefaults = async () => {
    for (let i = 0; i < DEFAULT_HABITS.length; i++) {
      await addHabit({ ...DEFAULT_HABITS[i], sort_order: i })
    }
  }

  if (loading) return <AppShell><PageLoader /></AppShell>

  return (
    <AppShell>
      <Header title="Habits" subtitle={`${completedCount}/${habits.length} done today`} />

      <div className="px-4 pb-4 space-y-4">
        {/* Tab toggle */}
        <div className="flex bg-surface-800 rounded-2xl p-1">
          {(['habits', 'checkin'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                tab === t ? 'bg-brand-500 text-white' : 'text-white/40'
              }`}
            >
              {t === 'habits' ? '✅ Habits' : '📝 Check-in'}
            </button>
          ))}
        </div>

        {tab === 'habits' ? (
          <>
            <HabitGrid habits={habits} onToggle={toggle} />

            {habits.length === 0 && (
              <Button variant="secondary" fullWidth onClick={seedDefaults}>
                Add Default Habits
              </Button>
            )}

            <Button
              variant="secondary"
              fullWidth
              onClick={() => setAddModalOpen(true)}
              className="flex items-center gap-2 justify-center"
            >
              <Plus size={16} />
              Add Custom Habit
            </Button>
          </>
        ) : (
          <Card>
            <DailyNote log={dailyLog} onSave={async (log) => { await saveNote(log) }} />
          </Card>
        )}
      </div>

      {/* Add habit modal */}
      <Modal open={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add Habit">
        <div className="p-4 pb-8 space-y-4">
          <Input
            label="Habit name"
            placeholder="e.g. Drink water"
            value={habitName}
            onChange={e => setHabitName(e.target.value)}
          />

          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Icon</p>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map(e => (
                <button
                  key={e}
                  onClick={() => setHabitIcon(e)}
                  className={`w-10 h-10 rounded-2xl text-xl transition-all ${
                    habitIcon === e ? 'bg-brand-500/30 scale-110' : 'bg-surface-800'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider font-medium mb-2">Color</p>
            <div className="flex gap-2">
              {['#22c55e','#3b82f6','#f59e0b','#ef4444','#a855f7','#06b6d4','#f97316'].map(c => (
                <button
                  key={c}
                  onClick={() => setHabitColor(c)}
                  style={{ backgroundColor: c }}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    habitColor === c ? 'scale-125 ring-2 ring-white/50' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <Button fullWidth onClick={handleAddHabit} disabled={!habitName.trim()}>
            Add Habit
          </Button>
        </div>
      </Modal>
    </AppShell>
  )
}
