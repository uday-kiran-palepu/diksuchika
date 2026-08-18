import { Link } from 'react-router-dom'
import { Globe, Link2, Mail, Share2 } from 'lucide-react'
import { navLinks } from '../../data/content'
import { Logo } from '../ui/Logo'

const socialLinks = [
  { icon: Link2, href: 'https://linkedin.com/company/diksuchika', label: 'LinkedIn' },
  { icon: Share2, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Globe, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Link2, href: 'https://github.com/uday-kiran-palepu/diksuchika', label: 'GitHub' },
]

export function Footer() {
  return (
    <footer className="border-t border-sky-400/10 bg-cyber-dark/80">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Diksuchika empowers businesses, students, and professionals with
              digital marketing, upskilling programs, and freelance-ready talent.
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-lg border border-sky-400/10 p-2 text-slate-400 transition hover:border-sky-400/30 hover:text-sky-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sky-400">
              Navigate
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 transition hover:text-sky-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sky-400">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sky-400" />
                contact@diksuchika.com
              </li>
              <li>Kakinada, Andhra Pradesh, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-sky-400/10 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Diksuchika. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
