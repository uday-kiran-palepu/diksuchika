import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Users } from 'lucide-react'
import { workshops } from '../data/content'
import { workshopRegistrationSchema } from '../lib/validations'
import type { Workshop } from '../types'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { Modal } from '../components/ui/Modal'
import { SectionHeading } from '../components/ui/SectionHeading'

function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    function update() {
      const diff = new Date(targetDate).getTime() - Date.now()
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      })
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return timeLeft
}

function WorkshopCard({
  workshop,
  onRegister,
}: {
  workshop: Workshop
  onRegister: (w: Workshop) => void
}) {
  const countdown = useCountdown(workshop.date)
  const seatsLeft = workshop.seatsTotal - workshop.seatsTaken
  const fillPercent = (workshop.seatsTaken / workshop.seatsTotal) * 100

  return (
    <GlassCard className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="warning">{workshop.mode}</Badge>
        <Badge>{workshop.track}</Badge>
      </div>
      <h3 className="mt-4 text-xl font-bold text-white">{workshop.title}</h3>
      <p className="mt-2 text-sm text-slate-400">{workshop.description}</p>

      <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
        <Calendar className="h-4 w-4 text-sky-400" />
        {new Date(workshop.date).toLocaleDateString('en-IN', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 text-center">
        {(['days', 'hours', 'minutes', 'seconds'] as const).map((unit) => (
          <div key={unit} className="rounded-lg bg-slate-900/60 py-2">
            <p className="text-lg font-bold text-sky-300">{countdown[unit]}</p>
            <p className="text-[10px] uppercase text-slate-500">{unit}</p>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" /> {seatsLeft} seats left
          </span>
          <span>{workshop.seatsTaken}/{workshop.seatsTotal}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-500"
            initial={{ width: 0 }}
            animate={{ width: `${fillPercent}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      <Button className="mt-4 w-full" onClick={() => onRegister(workshop)}>
        Register Now
      </Button>
    </GlassCard>
  )
}

type FormState = {
  name: string
  email: string
  phone: string
  organization: string
  track: string
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  track: '',
}

export function WorkshopsPage() {
  const [selected, setSelected] = useState<Workshop | null>(null)
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  function openRegister(workshop: Workshop) {
    setSelected(workshop)
    setForm({ ...initialForm, track: workshop.track })
    setErrors({})
    setSubmitted(false)
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const result = workshopRegistrationSchema.safeParse(form)
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormState
        fieldErrors[key] = issue.message
      }
      setErrors(fieldErrors)
      return
    }
    setSubmitted(true)
    setErrors({})
  }

  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Live Bootcamps"
          title="Upcoming workshops"
          description="Intensive, mentor-led sessions with real projects and portfolio outcomes."
          className="mb-12"
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {workshops.map((w) => (
            <WorkshopCard key={w.id} workshop={w} onRegister={openRegister} />
          ))}
        </div>
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={submitted ? 'Registration Confirmed' : 'Workshop Registration'}
      >
        {submitted ? (
          <p className="text-slate-300" data-testid="workshop-success">
            You&apos;re registered for <strong>{selected?.title}</strong>. We&apos;ll send
            confirmation to {form.email}.
          </p>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            {(
              [
                ['name', 'Full Name', 'text'],
                ['email', 'Email', 'email'],
                ['phone', 'Phone', 'tel'],
                ['organization', 'College / Company', 'text'],
              ] as const
            ).map(([field, label, type]) => (
              <label key={field} className="block text-sm text-slate-300">
                {label}
                <input
                  type={type}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-sky-400/50"
                  value={form[field]}
                  onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                />
                {errors[field] ? (
                  <span className="mt-1 text-xs text-red-400">{errors[field]}</span>
                ) : null}
              </label>
            ))}
            <label className="block text-sm text-slate-300">
              Selected Track
              <input
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-sky-400/50"
                value={form.track}
                onChange={(e) => setForm((f) => ({ ...f, track: e.target.value }))}
              />
              {errors.track ? (
                <span className="mt-1 text-xs text-red-400">{errors.track}</span>
              ) : null}
            </label>
            <Button type="submit" className="w-full">
              Submit Registration
            </Button>
          </form>
        )}
      </Modal>
    </div>
  )
}
