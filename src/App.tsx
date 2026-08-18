import { useState, type FormEvent } from 'react'

type Inquiry = {
  name: string
  email: string
  message: string
}

const initialInquiry: Inquiry = { name: '', email: '', message: '' }

function App() {
  const [inquiry, setInquiry] = useState<Inquiry>(initialInquiry)
  const [submitted, setSubmitted] = useState<Inquiry | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(inquiry)
    setInquiry(initialInquiry)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Diksuchika
            </p>
            <h1 className="text-xl font-bold">Digital growth studio</h1>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <section className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="mb-4 text-sm font-medium text-cyan-300">
              Technology, information, and media
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Build your brand with data-driven digital marketing.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Diksuchika helps small businesses, students, and professionals
              grow with practical web development, cloud solutions, and career
              guidance.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-cyan-950/30">
            <h3 className="text-lg font-semibold text-white">What we deliver</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>Digital marketing campaigns and analytics</li>
              <li>Modern web applications and landing pages</li>
              <li>Cloud-ready deployments and automation</li>
              <li>Professional skills and career guidance</li>
            </ul>
          </div>
        </section>

        <section id="services" className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Web Development',
              body: 'Responsive sites and apps built with React, TypeScript, and modern tooling.',
            },
            {
              title: 'Data Science',
              body: 'Customer insights and campaign performance tracking that inform decisions.',
            },
            {
              title: 'Cloud',
              body: 'Reliable hosting, CI/CD, and scalable infrastructure for growing teams.',
            },
          ].map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{service.body}</p>
            </article>
          ))}
        </section>

        <section id="contact" className="mt-20 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-white">Start a project inquiry</h3>
            <p className="mt-2 text-slate-300">
              Submit the form below to confirm the development environment can
              handle interactive product flows end to end.
            </p>
          </div>

          <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm text-slate-300">
              Name
              <input
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-cyan-400 focus:ring-2"
                value={inquiry.name}
                onChange={(event) =>
                  setInquiry((current) => ({ ...current, name: event.target.value }))
                }
                required
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-300">
              Email
              <input
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-cyan-400 focus:ring-2"
                type="email"
                value={inquiry.email}
                onChange={(event) =>
                  setInquiry((current) => ({ ...current, email: event.target.value }))
                }
                required
              />
            </label>
            <label className="grid gap-2 text-sm text-slate-300 md:col-span-2">
              Message
              <textarea
                className="min-h-32 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-cyan-400 focus:ring-2"
                value={inquiry.message}
                onChange={(event) =>
                  setInquiry((current) => ({ ...current, message: event.target.value }))
                }
                required
              />
            </label>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Send inquiry
              </button>
            </div>
          </form>

          {submitted ? (
            <div
              className="mt-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-100"
              data-testid="inquiry-success"
            >
              Inquiry received for <strong>{submitted.name}</strong> (
              {submitted.email}). We will follow up about: {submitted.message}
            </div>
          ) : null}
        </section>
      </main>
    </div>
  )
}

export default App
