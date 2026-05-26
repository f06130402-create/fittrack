import { cn } from '@/utils/cn'

interface BadgeProps {
  children: React.ReactNode
  color?: 'green' | 'blue' | 'yellow' | 'red' | 'purple' | 'cyan'
  className?: string
}

const colorMap = {
  green:  'bg-green-500/15  text-green-400  border-green-500/20',
  blue:   'bg-blue-500/15   text-blue-400   border-blue-500/20',
  yellow: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
  red:    'bg-red-500/15    text-red-400    border-red-500/20',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  cyan:   'bg-cyan-500/15   text-cyan-400   border-cyan-500/20',
}

export function Badge({ children, color = 'green', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
      colorMap[color],
      className
    )}>
      {children}
    </span>
  )
}
