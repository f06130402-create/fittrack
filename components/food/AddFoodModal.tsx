'use client'
import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import type { FoodEntry, MealType, SavedFood } from '@/types'
import { Star, Search, Plus } from 'lucide-react'
import { MEAL_LABELS } from '@/constants'
import { formatNumber } from '@/utils/formatters'

interface AddFoodModalProps {
  open: boolean
  onClose: () => void
  mealType: MealType
  date: string
  savedFoods: SavedFood[]
  onAdd: (entry: Omit<FoodEntry, 'id' | 'created_at'>) => Promise<void>
  onSearch: (q: string) => Promise<SavedFood[]>
  onSaveFood: (food: Omit<SavedFood, 'id' | 'created_at'>) => Promise<void>
}

const EMPTY_FORM = { name: '', calories: '', protein: '', carbs: '', fat: '', quantity: '1', unit: 'serving' }

export function AddFoodModal({
  open, onClose, mealType, date, savedFoods, onAdd, onSearch, onSaveFood
}: AddFoodModalProps) {
  const [tab, setTab] = useState<'search' | 'manual'>('search')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SavedFood[]>([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [saveToLib, setSaveToLib] = useState(false)

  const handleSearch = async (q: string) => {
    setQuery(q)
    if (q.trim()) {
      const r = await onSearch(q)
      setResults(r)
    } else {
      setResults([])
    }
  }

  const handleSelectSaved = async (food: SavedFood) => {
    setSaving(true)
    await onAdd({
      date, meal_type: mealType,
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      quantity: food.serving_size,
      unit: food.unit,
    })
    setSaving(false)
    onClose()
  }

  const handleManualAdd = async () => {
    if (!form.name || !form.calories) return
    setSaving(true)
    const entry = {
      date, meal_type: mealType,
      name: form.name,
      calories: parseFloat(form.calories) || 0,
      protein:  parseFloat(form.protein)  || 0,
      carbs:    parseFloat(form.carbs)    || 0,
      fat:      parseFloat(form.fat)      || 0,
      quantity: parseFloat(form.quantity) || 1,
      unit:     form.unit || 'serving',
    }
    await onAdd(entry)
    if (saveToLib) {
      await onSaveFood({ ...entry, serving_size: entry.quantity, is_favorite: false, use_count: 1 })
    }
    setForm(EMPTY_FORM)
    setSaving(false)
    onClose()
  }

  const displayList = query.trim() ? results : savedFoods.slice(0, 10)

  return (
    <Modal open={open} onClose={onClose} title={`Add to ${MEAL_LABELS[mealType]}`}>
      <div className="p-4 pb-8 space-y-4">
        {/* Tabs */}
        <div className="flex bg-surface-800 rounded-2xl p-1">
          {(['search', 'manual'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                tab === t ? 'bg-brand-500 text-white' : 'text-white/40 hover:text-white'
              }`}
            >
              {t === 'search' ? '🔍 My Foods' : '✏️ Manual Entry'}
            </button>
          ))}
        </div>

        {tab === 'search' ? (
          <div className="space-y-3">
            <Input
              placeholder="Search saved foods..."
              value={query}
              onChange={e => handleSearch(e.target.value)}
              prefix="🔍"
            />
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {displayList.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-white/30 text-sm">No foods saved yet.</p>
                  <button
                    onClick={() => setTab('manual')}
                    className="text-brand-400 text-sm mt-1 font-medium"
                  >
                    Add manually →
                  </button>
                </div>
              ) : displayList.map(food => (
                <button
                  key={food.id}
                  onClick={() => handleSelectSaved(food)}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors text-left"
                >
                  {food.is_favorite && <Star size={12} className="text-yellow-400 fill-yellow-400 shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{food.name}</p>
                    <p className="text-xs text-white/40">
                      {formatNumber(food.calories)} kcal · P:{food.protein}g C:{food.carbs}g F:{food.fat}g
                    </p>
                  </div>
                  <Plus size={16} className="text-brand-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <Input
              label="Food name *"
              placeholder="e.g. Chicken breast"
              value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Calories *" type="number" placeholder="0" suffix="kcal"
                value={form.calories} onChange={e => setForm(p => ({ ...p, calories: e.target.value }))} />
              <Input label="Protein" type="number" placeholder="0" suffix="g"
                value={form.protein} onChange={e => setForm(p => ({ ...p, protein: e.target.value }))} />
              <Input label="Carbs" type="number" placeholder="0" suffix="g"
                value={form.carbs} onChange={e => setForm(p => ({ ...p, carbs: e.target.value }))} />
              <Input label="Fat" type="number" placeholder="0" suffix="g"
                value={form.fat} onChange={e => setForm(p => ({ ...p, fat: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Quantity" type="number" placeholder="1"
                value={form.quantity} onChange={e => setForm(p => ({ ...p, quantity: e.target.value }))} />
              <Input label="Unit" placeholder="serving"
                value={form.unit} onChange={e => setForm(p => ({ ...p, unit: e.target.value }))} />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={saveToLib}
                onChange={e => setSaveToLib(e.target.checked)}
                className="rounded accent-brand-500"
              />
              <span className="text-sm text-white/60">Save to my foods library</span>
            </label>
            <Button
              fullWidth
              onClick={handleManualAdd}
              loading={saving}
              disabled={!form.name || !form.calories}
            >
              Add Food
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
