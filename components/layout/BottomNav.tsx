'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/utils/cn'
import { LayoutDashboard, UtensilsCrossed, Droplets, Scale, BarChart2, CheckSquare } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/',          icon: LayoutDashboard, label: 'Home'     },
  { href: '/food',      icon: UtensilsCrossed, label: 'Food'     },
  { href: '/water',     icon: Droplets,        label: 'Water'    },
  { href: '/weight',    icon: Scale,           label: 'Weight'   },
  { href: '/analytics', icon: BarChart2,       label: 'Stats'    },
  { href: '/habits',    icon: CheckSquare,     label: 'Habits'   },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface-900/95 backdrop-blur-xl border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around px-1 py-2">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all duration-200',
                active
                  ? 'text-brand-400'
                  : 'text-white/35 hover:text-white/60'
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
              <span className={cn('text-[10px] font-medium', active && 'text-brand-400')}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
