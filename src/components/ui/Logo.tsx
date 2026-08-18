import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type LogoProps = {
  className?: string
  showText?: boolean
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link to="/" className={cn('group flex items-center gap-3', className)}>
      <div className="relative flex h-10 w-10 items-center justify-center">
        <div className="absolute inset-0 rounded-xl bg-sky-400/20 blur-md transition group-hover:bg-sky-400/30" />
        <svg
          viewBox="0 0 40 40"
          className="relative h-10 w-10"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <rect
            x="4"
            y="4"
            width="32"
            height="32"
            rx="10"
            fill="url(#logoGrad)"
            opacity="0.15"
          />
          <path
            d="M12 28V12h8c5 0 8 2.5 8 7s-3 7-8 7h-4"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 10l6 6-6 6"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30 10v6h-6"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {showText ? (
        <div>
          <p className="text-lg font-bold tracking-tight text-white">Diksuchika</p>
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-sky-400/80">
            Digital · EdTech · Freelance
          </p>
        </div>
      ) : null}
    </Link>
  )
}
