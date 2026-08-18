import {
  Clapperboard,
  Code2,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { processSteps, services } from '../data/content'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TiltCard } from '../components/ui/TiltCard'

const iconMap = {
  Code2,
  Palette,
  TrendingUp,
  Clapperboard,
  Sparkles,
} as const

export function ServicesPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Agency Services"
          title="Full-spectrum digital solutions"
          description="From code to campaigns — we build, design, and grow your brand with measurable outcomes."
          className="mb-14"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Code2
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <TiltCard>
                  <GlassCard hover className="h-full p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-400/15">
                      <Icon className="h-6 w-6 text-sky-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-slate-500"
                        >
                          <span className="h-1 w-1 rounded-full bg-sky-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Our Process"
            title="How we deliver excellence"
            description="A proven five-step framework from discovery to scale."
            className="mb-12"
          />
          <div className="relative">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-sky-400/50 via-sky-400/20 to-transparent md:block" />
            <div className="space-y-6">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex gap-6 md:pl-16"
                >
                  <div className="absolute left-3 hidden h-6 w-6 items-center justify-center rounded-full border-2 border-sky-400 bg-cyber-dark text-xs font-bold text-sky-300 md:flex">
                    {step.step}
                  </div>
                  <GlassCard className="flex-1 p-6">
                    <div className="mb-1 flex items-center gap-3 md:hidden">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-400/15 text-sm font-bold text-sky-300">
                        {step.step}
                      </span>
                      <h3 className="font-semibold text-white">{step.title}</h3>
                    </div>
                    <h3 className="hidden font-semibold text-white md:block">{step.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{step.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
