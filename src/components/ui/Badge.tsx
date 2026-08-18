import { cn } from '../../lib/utils'

type BadgeProps = {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'locked' | 'unlocked'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variant === 'default' && 'bg-sky-400/15 text-sky-300',
        variant === 'success' && 'bg-emerald-500/15 text-emerald-300',
        variant === 'warning' && 'bg-amber-500/15 text-amber-300',
        variant === 'locked' && 'bg-slate-700/50 text-slate-300',
        variant === 'unlocked' && 'bg-sky-500/20 text-sky-200',
        className,
      )}
    >
      {children}
    </span>
  )
}
