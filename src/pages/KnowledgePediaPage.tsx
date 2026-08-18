import { useState } from 'react'
import { Crown, Sparkles } from 'lucide-react'
import { knowledgeResources, passPricing } from '../data/content'
import type { KnowledgeResource, PassType } from '../types'
import { CheckoutModal, ResourceCard } from '../components/ui/CheckoutModal'
import { Button } from '../components/ui/Button'
import { GlassCard } from '../components/ui/GlassCard'
import { SectionHeading } from '../components/ui/SectionHeading'

export function KnowledgePediaPage() {
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set())
  const [hasMonthlyPass, setHasMonthlyPass] = useState(false)
  const [checkoutResource, setCheckoutResource] = useState<KnowledgeResource | null>(null)
  const [checkoutPassType, setCheckoutPassType] = useState<PassType>('single')
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  function isUnlocked(resource: KnowledgeResource) {
    return hasMonthlyPass || unlockedIds.has(resource.id)
  }

  function handleUnlock(resource: KnowledgeResource) {
    setCheckoutResource(resource)
    setCheckoutPassType(resource.tier === 'crucial' ? 'crucial' : 'single')
    setCheckoutOpen(true)
  }

  function handleMonthlyPass() {
    setCheckoutResource(null)
    setCheckoutPassType('monthly')
    setCheckoutOpen(true)
  }

  function handleConfirm(resourceId: string, passType: PassType) {
    if (passType === 'monthly') {
      setHasMonthlyPass(true)
    } else {
      setUnlockedIds((prev) => new Set([...prev, resourceId]))
    }
  }

  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="KnowledgePedia"
          title="Resource vault"
          description="Notion prompts, guides, roadmaps, and cheat sheets — unlock what you need."
          className="mb-10"
        />

        <div className="mb-10 grid gap-4 md:grid-cols-3">
          <GlassCard className="p-5">
            <Sparkles className="mb-2 h-5 w-5 text-sky-400" />
            <h3 className="font-semibold text-white">{passPricing.regular.label}</h3>
            <p className="mt-1 text-2xl font-bold text-sky-300">₹{passPricing.regular.price}</p>
            <p className="mt-1 text-xs text-slate-500">Per regular file · {passPricing.regular.duration}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <Sparkles className="mb-2 h-5 w-5 text-amber-400" />
            <h3 className="font-semibold text-white">{passPricing.crucial.label}</h3>
            <p className="mt-1 text-2xl font-bold text-amber-300">₹{passPricing.crucial.price}</p>
            <p className="mt-1 text-xs text-slate-500">Crucial files · {passPricing.crucial.duration}</p>
          </GlassCard>
          <GlassCard className="border-sky-400/30 p-5 ring-1 ring-sky-400/20">
            <Crown className="mb-2 h-5 w-5 text-sky-400" />
            <h3 className="font-semibold text-white">{passPricing.monthly.label}</h3>
            <p className="mt-1 text-2xl font-bold text-sky-300">₹{passPricing.monthly.price}</p>
            <p className="mt-1 text-xs text-slate-500">{passPricing.monthly.duration} all-access</p>
            <Button className="mt-3 w-full" size="sm" onClick={handleMonthlyPass}>
              Get Monthly Pass
            </Button>
          </GlassCard>
        </div>

        {hasMonthlyPass ? (
          <div className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            All-Access Monthly Pass active — all resources unlocked.
          </div>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {knowledgeResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              unlocked={isUnlocked(resource)}
              onUnlock={handleUnlock}
            />
          ))}
        </div>
      </div>

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        resource={checkoutResource}
        passType={checkoutPassType}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
