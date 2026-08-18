import { useState } from 'react'
import { Calendar, CheckCircle } from 'lucide-react'
import { contactServices } from '../data/content'
import { contactLeadSchema } from '../lib/validations'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'

type FormState = {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const result = contactLeadSchema.safeParse(form)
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
    setForm(initialForm)
  }

  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Start your digital journey"
          description="Tell us about your project, enrollment, or collaboration goals."
          className="mb-12"
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <GlassCard className="p-8">
            <h3 className="text-lg font-semibold text-white">Lead intake form</h3>
            <p className="mt-1 text-sm text-slate-400">
              We respond within 24 hours on business days.
            </p>

            {submitted ? (
              <div
                className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-100"
                data-testid="contact-success"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <p className="text-sm">
                  Thank you! Your inquiry has been received. We&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {(
                  [
                    ['name', 'Full Name', 'text'],
                    ['email', 'Email', 'email'],
                    ['phone', 'Phone', 'tel'],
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
                  Service Interest
                  <select
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-sky-400/50"
                    value={form.service}
                    onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                  >
                    <option value="">Select a service</option>
                    {contactServices.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <span className="mt-1 text-xs text-red-400">{errors.service}</span>
                  ) : null}
                </label>
                <label className="block text-sm text-slate-300">
                  Message
                  <textarea
                    className="mt-1 min-h-28 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-sky-400/50"
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  />
                  {errors.message ? (
                    <span className="mt-1 text-xs text-red-400">{errors.message}</span>
                  ) : null}
                </label>
                <Button type="submit" className="w-full">
                  Send Inquiry
                </Button>
              </form>
            )}
          </GlassCard>

          <div className="space-y-6">
            <GlassCard className="p-8">
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-sky-400" />
                <h3 className="text-lg font-semibold text-white">Book a strategy call</h3>
              </div>
              <p className="mb-4 text-sm text-slate-400">
                Schedule a 30-minute discovery call with our team via Calendly.
              </p>
              <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-sky-400/20 bg-slate-950/40">
                <div className="text-center">
                  <Calendar className="mx-auto h-10 w-10 text-sky-400/60" />
                  <p className="mt-3 text-sm font-medium text-slate-300">Calendly Embed</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Add your Calendly URL to enable live booking
                  </p>
                  <a
                    href="https://calendly.com"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm text-sky-400 hover:text-sky-300"
                  >
                    Open Calendly →
                  </a>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-semibold text-white">Office</h3>
              <p className="mt-2 text-sm text-slate-400">
                Kakinada, Andhra Pradesh, India
              </p>
              <p className="mt-1 text-sm text-sky-300">contact@diksuchika.com</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
