import { cn } from '../../lib/utils'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' && 'px-4 py-2 text-sm',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-6 py-3 text-base',
        variant === 'primary' &&
          'bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 hover:from-sky-300 hover:to-sky-400 glow-button',
        variant === 'secondary' &&
          'border border-sky-400/40 bg-sky-400/10 text-sky-200 hover:border-sky-300/60 hover:bg-sky-400/20',
        variant === 'ghost' && 'text-slate-300 hover:bg-white/5 hover:text-white',
        className,
      )}
      {...props}
    />
  )
}
