'use client'
import Link from 'next/link'
import { Settings } from 'lucide-react'
import { formatDate } from '@/utils/dateUtils'

interface HeaderProps {
  title: string
  subtitle?: string
  showSettings?: boolean
}

export function Header({ title, subtitle, showSettings = false }: HeaderProps) {
  const todayLabel = formatDate(new Date().toISOString().split('T')[0], 'EEEE, MMM d')

  return (
    <header className="flex items-center justify-between px-5 pt-14 pb-4">
      <div>
        <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-0.5">
          {todayLabel}
        </p>
        <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-white/50 mt-0.5">{subtitle}</p>}
      </div>
      {showSettings && (
        <Link
          href="/goals"
          className="p-2.5 rounded-2xl bg-surface-800 border border-white/10 text-white/60 hover:text-white transition-colors"
        >
          <Settings size={18} />
        </Link>
      )}
    </header>
  )
}
