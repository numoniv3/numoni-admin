import { CheckCircle2, Clock, XCircle } from 'lucide-react'
import type { CampaignResponseDto } from '@/lib/api/numoni/types/rewards'
import { approvalLine } from './campaign-meta'

const STYLE = {
  wait: { icon: Clock, cls: 'border-orangeb/30 bg-orangeb/5 text-orangeb' },
  ok: { icon: CheckCircle2, cls: 'border-brand/30 bg-brand/5' },
  bad: { icon: XCircle, cls: 'border-red-500/30 bg-red-500/5 text-red-700 dark:text-red-300' },
} as const

/** Where the campaign's budget approval stands — nothing when no approval was involved. */
export function ApprovalNotice({ campaign }: { campaign: CampaignResponseDto }) {
  const line = approvalLine(campaign)
  if (!line) return null
  const { icon: Icon, cls } = STYLE[line.tone]
  return (
    <div className={`rounded-2xl border p-3.5 flex gap-2.5 text-xs leading-relaxed ${cls}`}>
      <Icon className="h-4 w-4 shrink-0 mt-px" />
      <span>{line.text}</span>
    </div>
  )
}
