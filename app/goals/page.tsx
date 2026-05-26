'use client'
import { useRouter } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { GoalsForm } from '@/components/goals/GoalsForm'
import { PageLoader } from '@/components/ui/Spinner'
import { useGoals } from '@/hooks/useGoals'

export default function GoalsPage() {
  const router = useRouter()
  const { goals, loading, saving, updateGoals } = useGoals()

  const handleSave = async (input: Parameters<typeof updateGoals>[0]) => {
    await updateGoals(input)
    router.push('/')
  }

  if (loading) return <AppShell><PageLoader /></AppShell>

  return (
    <AppShell>
      <div className="px-4 pt-14 pb-8">
        <GoalsForm
          initial={goals}
          onSave={handleSave}
          saving={saving}
        />
      </div>
    </AppShell>
  )
}
