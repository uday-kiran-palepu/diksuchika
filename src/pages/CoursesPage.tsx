import { useState } from 'react'
import { motion } from 'framer-motion'
import { courseCategories, courses } from '../data/content'
import { Accordion } from '../components/ui/Accordion'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { Modal } from '../components/ui/Modal'
import { SectionHeading } from '../components/ui/SectionHeading'
import type { Course } from '../types'

export function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [enrollCourse, setEnrollCourse] = useState<Course | null>(null)
  const [enrolled, setEnrolled] = useState(false)

  const filtered =
    activeCategory === 'All'
      ? courses
      : courses.filter((c) => c.category === activeCategory)

  function handleEnroll() {
    setEnrolled(true)
    setTimeout(() => {
      setEnrollCourse(null)
      setEnrolled(false)
    }, 2000)
  }

  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="EdTech Upskilling"
          title="Courses & learning tracks"
          description="Technical, creative, and career-ready programs designed for the Indian market."
          className="mb-10"
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {courseCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? 'bg-sky-400/20 text-sky-300 ring-1 ring-sky-400/40'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="p-6">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <Badge>{course.category}</Badge>
                  <Badge variant="default">{course.level}</Badge>
                  {course.featured ? <Badge variant="warning">Featured</Badge> : null}
                </div>
                <h3 className="text-xl font-bold text-white">{course.title}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {course.duration} · {course.price}
                </p>
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
                    Syllabus
                  </p>
                  <Accordion
                    items={[
                      {
                        id: course.id,
                        title: 'View full syllabus',
                        content: course.syllabus,
                      },
                    ]}
                  />
                </div>
                <Button className="mt-4 w-full" onClick={() => setEnrollCourse(course)}>
                  Enroll Now
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal
        open={enrollCourse !== null}
        onClose={() => setEnrollCourse(null)}
        title={enrolled ? 'Enrollment Confirmed!' : 'Enroll in Course'}
      >
        {enrolled ? (
          <p className="text-slate-300">
            You&apos;re enrolled in <strong>{enrollCourse?.title}</strong>. Check your email
            for onboarding details.
          </p>
        ) : enrollCourse ? (
          <div className="space-y-4">
            <p className="text-slate-300">
              Confirm enrollment for <strong>{enrollCourse.title}</strong> at{' '}
              <span className="text-sky-300">{enrollCourse.price}</span>.
            </p>
            <Button className="w-full" onClick={handleEnroll}>
              Confirm Enrollment
            </Button>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
