'use client'
import type { HabitWithCompletion } from '@/types'
import { Flame } from 'lucide-react'

interface HabitGridProps {
  habits: HabitWithCompletion[]
  onToggle: (id: string, completed: boolean) => void
}

export function HabitGrid({ habits, onToggle }: HabitGridProps) {
  if (habits.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-4xl mb-3">✅</p>
        <p className="text-white/40 text-sm">No habits yet. Add one below!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {habits.map(habit => (
        <button
          key={habit.id}
          onClick={() => onToggle(habit.id!, !habit.completed_today)}
          className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all active:scale-98 ${
            habit.completed_today
              ? 'bg-brand-500/10 border-brand-500/30'
              : 'bg-surface-800 border-white/5 hover:border-white/15'
          }`}
        >
          {/* Icon */}
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
            style={{ backgroundColor: habit.completed_today ? `${habit.color}20` : 'rgba(255,255,255,0.05)' }}
          >
            {habit.icon}
          </div>

          {/* Info */}
          <div className="flex-1 text-left">
            <p className={`text-sm font-semibold ${habit.completed_today ? 'text-white' : 'text-white/70'}`}>
              {habit.name}
            </p>
            {habit.streak > 0 && (
              <div className="flex items-center gap-1 mt-0.5">
                <Flame size={11} className="text-orange-400" />
                <span className="text-xs text-orange-400">{habit.streak} day streak</span>
              </div>
            )}
          </div>

          {/* Checkmark */}
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            habit.completed_today
              ? 'bg-brand-500 border-brand-500'
              : 'border-white/20'
          }`}>
            {habit.completed_today && (
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
