import { cn } from '@/utils/cn'
import { clamp } from '@/utils/formatters'

// ─── Linear Progress Bar ──────────────────────────────────────────────────────

interface ProgressBarProps {
  value: number        // 0–100
  color?: string
  height?: 'sm' | 'md' | 'lg'
  className?: string
  animate?: boolean
}

export function ProgressBar({
  value,
  color = '#22c55e',
  height = 'md',
  className,
  animate = true,
}: ProgressBarProps) {
  const clamped = clamp(value, 0, 100)
  const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' }

  return (
    <div className={cn('w-full bg-white/10 rounded-full overflow-hidden', heights[height], className)}>
      <div
        className={cn('h-full rounded-full', animate && 'transition-all duration-700 ease-out')}
        style={{ width: `${clamped}%`, backgroundColor: color }}
      />
    </div>
  )
}

// ─── Circular Progress Ring ───────────────────────────────────────────────────

interface ProgressRingProps {
  value: number        // 0–100
  size?: number        // px
  strokeWidth?: number
  color?: string
  bgColor?: string
  children?: React.ReactNode
  className?: string
}

export function ProgressRing({
  value,
  size = 120,
  strokeWidth = 8,
  color = '#22c55e',
  bgColor = 'rgba(255,255,255,0.08)',
  children,
  className,
}: ProgressRingProps) {
  const clamped  = clamp(value, 0, 100)
  const radius   = (size - strokeWidth) / 2
  const circ     = 2 * Math.PI * radius
  const offset   = circ - (clamped / 100) * circ
  const center   = size / 2

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background ring */}
        <circle
          cx={center} cy={center} r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress ring */}
        <circle
          cx={center} cy={center} r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.7s ease' }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  )
}
