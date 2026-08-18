import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, ExternalLink } from 'lucide-react'
import { aiTools, toolCategories } from '../data/content'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cn } from '../lib/utils'

export function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [previewId, setPreviewId] = useState<string | null>(aiTools[0]?.id ?? null)

  const filtered =
    activeCategory === 'All'
      ? aiTools
      : aiTools.filter((t) => t.category === activeCategory)

  const preview = aiTools.find((t) => t.id === previewId) ?? filtered[0]

  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="AI Micro-Tools"
          title="Custom AI tools dashboard"
          description="Explore Diksuchika-built AI utilities for marketing, career, and development workflows."
          className="mb-10"
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {toolCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition',
                activeCategory === cat
                  ? 'bg-sky-400/20 text-sky-300 ring-1 ring-sky-400/40'
                  : 'bg-slate-800/50 text-slate-400 hover:text-white',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-2">
            {filtered.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setPreviewId(tool.id)}
                className={cn(
                  'w-full rounded-xl border p-4 text-left transition',
                  preview?.id === tool.id
                    ? 'border-sky-400/40 bg-sky-400/10'
                    : 'border-slate-800 bg-slate-900/40 hover:border-sky-400/20',
                )}
              >
                <div className="flex items-center gap-3">
                  <Bot className="h-5 w-5 text-sky-400" />
                  <div>
                    <p className="font-semibold text-white">{tool.name}</p>
                    <p className="text-xs text-slate-500">{tool.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3">
            {preview ? (
              <GlassCard className="overflow-hidden">
                <div
                  className={cn(
                    'flex h-48 items-center justify-center bg-gradient-to-br',
                    preview.previewGradient,
                  )}
                >
                  <div className="text-center">
                    <Bot className="mx-auto h-12 w-12 text-sky-300" />
                    <p className="mt-2 text-sm font-medium text-white">{preview.name}</p>
                    <p className="text-xs text-slate-400">Live preview</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">{preview.name}</h3>
                      <p className="mt-1 text-sm text-sky-400">{preview.category}</p>
                    </div>
                    <button
                      type="button"
                      className="flex items-center gap-1 rounded-lg border border-sky-400/20 px-3 py-1.5 text-xs text-sky-300 transition hover:bg-sky-400/10"
                    >
                      Open <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {preview.description}
                  </p>
                  <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Browser Preview
                    </p>
                    <div className="space-y-2">
                      <div className="h-3 w-3/4 rounded bg-slate-800" />
                      <div className="h-3 w-full rounded bg-slate-800" />
                      <div className="h-3 w-5/6 rounded bg-slate-800" />
                      <motion.div
                        className="mt-3 h-8 rounded-lg bg-sky-400/20"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
