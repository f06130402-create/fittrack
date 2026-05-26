'use client'
import { useState } from 'react'
import { WATER_QUICK_ADD } from '@/constants'
import { formatWater } from '@/utils/formatters'
import { Plus } from 'lucide-react'

interface QuickAddButtonsProps {
  onAdd: (ml: number) => Promise<void>
}

export function QuickAddButtons({ onAdd }: QuickAddButtonsProps) {
  const [loading, setLoading] = useState<number | null>(null)
  const [custom, setCustom] = useState('')

  const handle = async (ml: number) => {
    setLoading(ml)
    await onAdd(ml)
    setLoading(null)
  }

  const handleCustom = async () => {
    const val = parseInt(custom)
    if (!val || val <= 0) return
    await handle(val)
    setCustom('')
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-white/40 uppercase tracking-wider font-medium">Quick Add</p>
      <div className="grid grid-cols-3 gap-2">
        {WATER_QUICK_ADD.map(({ label, amount }) => (
          <button
            key={amount}
            onClick={() => handle(amount)}
            disabled={loading !== null}
            className="flex flex-col items-center gap-1 py-3 rounded-2xl bg-surface-800 border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all active:scale-95 disabled:opacity-50"
          >
            <span className="text-lg">💧</span>
            <span className="text-sm font-bold text-white">{label}</span>
            {loading === amount && (
              <span className="text-xs text-cyan-400">Adding...</span>
            )}
          </button>
        ))}
      </div>

      {/* Custom amount */}
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Custom amount (ml)"
          value={custom}
          onChange={e => setCustom(e.target.value)}
          className="flex-1 bg-surface-800 border border-white/10 rounded-2xl px-4 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-cyan-500/50"
        />
        <button
          onClick={handleCustom}
          disabled={!custom || loading !== null}
          className="px-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-white font-semibold transition-colors disabled:opacity-50 flex items-center gap-1"
        >
          <Plus size={16} />
          Add
        </button>
      </div>
    </div>
  )
}
