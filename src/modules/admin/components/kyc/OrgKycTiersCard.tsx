'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { OrgKycTier } from '@/lib/api/numoni/types/org'
import { useSaveOrgKycTiers } from '../../api/useAdminMutations'
import { useOrgKycTiersQuery } from '../../api/useAdminQueries'

type CapKey = 'customersCap' | 'txnsMonthCap' | 'withdrawalCap'

const CAPS: { key: CapKey; label: string }[] = [
  { key: 'customersCap', label: 'Customers' },
  { key: 'txnsMonthCap', label: 'Transactions / month (₦)' },
  { key: 'withdrawalCap', label: 'Largest withdrawal (₦)' },
]

/** A cap as typed: digits only; empty means unlimited. */
const capInput = (v: number | null) => (v === null ? '' : String(v))
const capValue = (s: string): number | null => {
  const n = Number(s.replace(/\D/g, ''))
  return s.trim() && n > 0 ? n : null
}

/**
 * The organisation KYC ladder — Starter / Verified / Enterprise caps and what
 * each tier asks for. Every fintech, brand and reseller Compliance screen
 * reads it. `GET/PUT /admin/kyc/org-tiers`.
 */
export function OrgKycTiersCard() {
  const { data } = useOrgKycTiersQuery()
  const save = useSaveOrgKycTiers()
  const [tiers, setTiers] = useState<OrgKycTier[]>(data)
  const dirty = JSON.stringify(tiers) !== JSON.stringify(data)

  const patch = (tier: number, change: Partial<OrgKycTier>) => setTiers((ts) => ts.map((t) => (t.tier === tier ? { ...t, ...change } : t)))

  const submit = () => {
    if (tiers.some((t) => !t.name.trim() || !t.needs.trim())) return toast.error('Every tier needs a name and its requirements')
    save.mutate(tiers.map((t) => ({ ...t, name: t.name.trim(), needs: t.needs.trim(), documentLabel: t.documentLabel.trim() || t.needs.trim() })))
  }

  return (
    <div className="card-surface p-5 mb-4">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display font-bold">Organisation tier policy</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Caps fintech, brand and reseller accounts get at each KYC tier. Leave a cap empty for unlimited.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          {dirty && <Button variant="outline" className="rounded-full" disabled={save.isPending} onClick={() => setTiers(data)}>Reset</Button>}
          <Button className="rounded-full bg-brand text-black font-semibold hover:bg-brand/90" disabled={!dirty || save.isPending} onClick={submit}>
            {save.isPending ? 'Saving…' : 'Save policy'}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {tiers.map((t) => (
          <div key={t.tier} className="rounded-xl border p-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted font-display text-xs font-bold">T{t.tier}</span>
              <Input value={t.name} onChange={(e) => patch(t.tier, { name: e.target.value })} placeholder="Tier name" className="h-8 font-semibold" />
            </div>
            {CAPS.map((c) => (
              <div key={c.key}>
                <label className="text-[11px] font-medium text-muted-foreground">{c.label}</label>
                <Input className="mt-1 h-8 tnum" inputMode="numeric" placeholder="Unlimited"
                  value={capInput(t[c.key])} onChange={(e) => patch(t.tier, { [c.key]: capValue(e.target.value) } as Pick<OrgKycTier, CapKey>)} />
              </div>
            ))}
            <div>
              <label className="text-[11px] font-medium text-muted-foreground">Requires</label>
              <Input className="mt-1 h-8" value={t.needs} onChange={(e) => patch(t.tier, { needs: e.target.value })} placeholder="e.g. CAC certificate + BVN" />
            </div>
            <div>
              <label className="text-[11px] font-medium text-muted-foreground">Document label</label>
              <Input className="mt-1 h-8" value={t.documentLabel} onChange={(e) => patch(t.tier, { documentLabel: e.target.value })} placeholder="Shown under submitted documents" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
