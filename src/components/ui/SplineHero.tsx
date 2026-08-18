import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

const Spline = lazy(() =>
  import('@splinetool/react-spline').then((mod) => ({ default: mod.default })),
)

const SPLINE_SCENE = import.meta.env.VITE_SPLINE_SCENE_URL as string | undefined

function SplineFallback() {
  return (
    <div className="spline-placeholder relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-sky-400/20">
      <div className="absolute inset-0 animate-pulse-glow bg-gradient-to-br from-sky-500/10 via-transparent to-sky-600/10" />
      <div className="relative text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10">
          <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
            <path
              d="M14 36V12h10c6 0 10 3 10 8.5S30 29 24 29h-6"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M32 14l8 8-8 8"
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <p className="text-sm font-medium text-sky-300">3D Experience Canvas</p>
        <p className="mt-1 text-xs text-slate-500">
          Set VITE_SPLINE_SCENE_URL to load a live Spline scene
        </p>
      </div>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-sky-400/40"
          style={{
            top: `${20 + i * 12}%`,
            left: `${15 + i * 14}%`,
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export function SplineHero() {
  if (!SPLINE_SCENE) {
    return <SplineFallback />
  }

  return (
    <div className="h-full min-h-[320px] w-full overflow-hidden rounded-2xl border border-sky-400/20">
      <Suspense fallback={<SplineFallback />}>
        <Spline scene={SPLINE_SCENE} className="h-full w-full" />
      </Suspense>
    </div>
  )
}
