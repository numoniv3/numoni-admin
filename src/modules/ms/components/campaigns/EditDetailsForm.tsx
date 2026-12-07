'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { CampaignResponseDto, EnumOptionDto, UpdateCampaignDto } from '@/lib/api/numoni/types/rewards'
import { useUpdateCampaign } from '@/modules/ms/api/useCampaignQueries'
import { dayToIso, fmtDate, isClosed, titleCase } from './campaign-meta'

const toDay = (iso?: string | null) => (iso ? iso.slice(0, 10) : '')

/**
 * Step 1 for an existing campaign — `PATCH /rewards/campaigns/{id}`. Name and
 * description any time; the start date only before the campaign has started;
 * the end date until it has ended (never into the past or before the start).
 */
export function EditDetailsForm({ campaign: c, channels }: { campaign: CampaignResponseDto; channels: EnumOptionDto[] }) {
  const update = useUpdateCampaign()
  const [name, setName] = useState(c.name)
  const [description, setDescription] = useState(c.description ?? '')
  const [start, setStart] = useState(toDay(c.startDate))
  const [end, setEnd] = useState(toDay(c.endDate))
  const startLocked = !!c.startedAt || !['DRAFT', 'SCHEDULED', 'PENDING_APPROVAL'].includes(c.status)
  const endLocked = isClosed(c.status)
  const today = new Date().toISOString().slice(0, 10)

  const submit = () => {
    if (!name.trim()) return toast.error('Name your campaign')
    if (start && end && end < start) return toast.error('End date must be after the start date')
    if (end && end !== toDay(c.endDate) && end < today) return toast.error('The end date can’t be in the past')
    const body: UpdateCampaignDto = {}
    if (name.trim() !== c.name) body.name = name.trim()
    if (description.trim() !== (c.description ?? '')) body.description = description.trim()
    if (!startLocked && start !== toDay(c.startDate)) body.startDate = dayToIso(start)
    if (!endLocked && end !== toDay(c.endDate)) body.endDate = dayToIso(end, true)
    if (!Object.keys(body).length) return toast('Nothing to save')
    update.mutate({ campaignId: c.id, body })
  }

  const channel = channels.find((x) => x.value === c.channel)?.label ?? titleCase(c.channel)

  return (
    <div className="space-y-3.5">
      <div className="text-[11px] text-muted-foreground tnum">{c.reference} · {channel} · created {fmtDate(c.createdAt)}</div>
      <div>
        <label className="label-caps">Campaign name</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
      </div>
      <div>
        <label className="label-caps">Description <span className="normal-case text-muted-foreground/70">(optional)</span></label>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 min-h-[72px]" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label-caps">Start date</label>
          <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} disabled={startLocked} className="mt-1.5 tnum" />
        </div>
        <div>
          <label className="label-caps">End date</label>
          <Input type="date" value={end} min={today} onChange={(e) => setEnd(e.target.value)} disabled={endLocked} className="mt-1.5 tnum" />
        </div>
      </div>
      <p className="text-[11px] text-muted-foreground">
        {startLocked ? 'The start date is fixed once the campaign has started. ' : ''}
        {endLocked ? 'This campaign has ended, so its dates can’t change. ' : 'The end date can move earlier or later, but not into the past. '}
        Channel is set in the Audience step.
      </p>
      <Button onClick={submit} disabled={update.isPending} className="w-full h-11 rounded-full bg-brand text-black font-bold hover:bg-brand/90">
        {update.isPending ? 'Saving…' : 'Save details'}
      </Button>
    </div>
  )
}
