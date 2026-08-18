import { useState } from 'react'
import { CreditCard, Lock, Unlock } from 'lucide-react'
import type { KnowledgeResource, PassType } from '../../types'
import { passPricing } from '../../data/content'
import { Modal } from './Modal'
import { Button } from './Button'
import { Badge } from './Badge'

type CheckoutModalProps = {
  open: boolean
  onClose: () => void
  resource: KnowledgeResource | null
  passType: PassType
  onConfirm: (resourceId: string, passType: PassType) => void
}

export function CheckoutModal({
  open,
  onClose,
  resource,
  passType,
  onConfirm,
}: CheckoutModalProps) {
  const [processing, setProcessing] = useState(false)

  const pricing =
    passType === 'monthly'
      ? passPricing.monthly
      : passType === 'crucial' || resource?.tier === 'crucial'
        ? passPricing.crucial
        : passPricing.regular

  async function handlePay() {
    if (!resource && passType !== 'monthly') return
    setProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    if (resource) onConfirm(resource.id, passType)
    else onConfirm('monthly-pass', 'monthly')
    setProcessing(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Simulated Checkout"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-xl border border-sky-400/20 bg-sky-400/5 p-4">
          <CreditCard className="h-8 w-8 text-sky-400" />
          <div>
            <p className="font-semibold text-white">
              {passType === 'monthly'
                ? 'All-Access Monthly Pass'
                : resource?.title}
            </p>
            <p className="text-sm text-slate-400">
              {pricing.label} · {pricing.duration}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-slate-900/60 px-4 py-3">
          <span className="text-slate-400">Total</span>
          <span className="text-2xl font-bold text-sky-300">₹{pricing.price}</span>
        </div>
        <p className="text-xs text-slate-500">
          This is a simulated payment flow for demo purposes. No real charges are made.
        </p>
        <Button className="w-full" onClick={handlePay} disabled={processing}>
          {processing ? 'Processing…' : `Pay ₹${pricing.price}`}
        </Button>
      </div>
    </Modal>
  )
}

type ResourceCardProps = {
  resource: KnowledgeResource
  unlocked: boolean
  onUnlock: (resource: KnowledgeResource) => void
}

export function ResourceCard({ resource, unlocked, onUnlock }: ResourceCardProps) {
  return (
    <div className="glass-card flex flex-col rounded-2xl p-5">
      <div className="mb-3 flex items-start justify-between gap-2">
        <Badge variant={unlocked ? 'unlocked' : 'locked'}>
          {unlocked ? (
            <span className="flex items-center gap-1">
              <Unlock className="h-3 w-3" /> Unlocked
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Lock className="h-3 w-3" /> Locked
            </span>
          )}
        </Badge>
        <Badge variant={resource.tier === 'crucial' ? 'warning' : 'default'}>
          {resource.tier === 'crucial' ? '₹10' : '₹1'}
        </Badge>
      </div>
      <h3 className="text-lg font-semibold text-white">{resource.title}</h3>
      <p className="mt-1 text-xs text-sky-400">{resource.type}</p>
      <p className="mt-2 flex-1 text-sm text-slate-400">{resource.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-800/80 px-2 py-0.5 text-xs text-slate-400"
          >
            {tag}
          </span>
        ))}
      </div>
      <Button
        className="mt-4 w-full"
        variant={unlocked ? 'secondary' : 'primary'}
        size="sm"
        onClick={() => !unlocked && onUnlock(resource)}
        disabled={unlocked}
      >
        {unlocked ? 'Access Granted' : `Unlock · ₹${resource.priceInr}`}
      </Button>
    </div>
  )
}
