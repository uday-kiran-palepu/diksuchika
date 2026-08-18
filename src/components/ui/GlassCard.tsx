import { cn } from '../../lib/utils'

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  hover?: boolean
}

export function GlassCard({ className, hover = false, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl',
        hover && 'transition-all duration-300 hover:border-sky-400/30 hover:shadow-sky-500/10',
        className,
      )}
      {...props}
    />
  )
}
