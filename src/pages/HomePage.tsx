import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import {
  courses,
  heroStats,
  services,
  testimonials,
  workshops,
} from '../data/content'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading, SectionLink } from '../components/ui/SectionHeading'
import { SplineHero } from '../components/ui/SplineHero'
import { Badge } from '../components/ui/Badge'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export function HomePage() {
  const featuredCourses = courses.filter((c) => c.featured).slice(0, 3)
  const upcomingWorkshops = workshops.slice(0, 2)

  return (
    <div>
      <section className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.08),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">Agency · EdTech · Freelance</Badge>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              <span className="gradient-text">Empowering Your Digital Evolution</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              From performance marketing to full-stack development and AI-powered
              upskilling — Diksuchika is your compass for growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/courses">
                <Button size="lg">Explore Courses</Button>
              </Link>
              <Link to="/services">
                <Button variant="secondary" size="lg">
                  Hire Our Agency
                </Button>
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-sky-300">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <SplineHero />
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <SectionHeading
              eyebrow="Agency"
              title="Services that scale brands"
              description="End-to-end digital solutions for startups, SMBs, and enterprises."
            />
            <SectionLink to="/services" label="View all services" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard hover className="h-full p-6">
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{service.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <SectionHeading
              eyebrow="EdTech"
              title="Featured courses"
              description="Industry-aligned tracks for technical and non-technical learners."
            />
            <SectionLink to="/courses" label="Browse courses" />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredCourses.map((course) => (
              <GlassCard key={course.id} hover className="p-6">
                <Badge>{course.category}</Badge>
                <h3 className="mt-3 text-lg font-semibold text-white">{course.title}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {course.duration} · {course.level}
                </p>
                <p className="mt-3 text-xl font-bold text-sky-300">{course.price}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <SectionHeading
              eyebrow="Bootcamps"
              title="Upcoming workshops"
              description="Live intensives with mentors and hands-on projects."
            />
            <SectionLink to="/workshops" label="View workshops" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {upcomingWorkshops.map((workshop) => (
              <GlassCard key={workshop.id} className="p-6">
                <div className="flex items-center justify-between">
                  <Badge variant="warning">{workshop.mode}</Badge>
                  <span className="text-sm text-sky-400">
                    {workshop.seatsTotal - workshop.seatsTaken} seats left
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{workshop.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{workshop.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by learners and brands"
            align="center"
            className="mb-10"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <GlassCard key={t.id} className="p-6">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-sky-400 text-sky-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-slate-300">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 font-semibold text-white">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <GlassCard className="flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold text-white">Ready to evolve digitally?</h2>
              <p className="mt-2 text-slate-400">
                Book a strategy call or explore our learning paths today.
              </p>
            </div>
            <Link to="/contact">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </GlassCard>
        </div>
      </section>
    </div>
  )
}
