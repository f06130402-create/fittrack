import { cn } from '@/utils/cn'
import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ variant = 'default', padding = 'md', className, children, ...props }: CardProps) {
  const variants = {
    default:  'bg-surface-800 border border-white/5',
    elevated: 'bg-surface-800 border border-white/10 shadow-xl shadow-black/20',
    outlined: 'bg-transparent border border-white/15',
  }

  const paddings = {
    none: '',
    sm:   'p-3',
    md:   'p-4',
    lg:   'p-6',
  }

  return (
    <div
      className={cn('rounded-3xl', variants[variant], paddings[padding], className)}
      {...props}
    >
      {children}
    </div>
  )
}
