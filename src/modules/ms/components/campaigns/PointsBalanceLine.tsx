'use client'

import { apiErrorMessage } from '@/lib/api/numoni/errors'
import { useRewardsBalanceQuery } from '@/modules/ms/api/useCampaignQueries'

/** Points come back as scale-6 decimal strings. */
const pts = (v: string) => Math.floor(Number(v) || 0).toLocaleString()

/** "You have X free points" for the budget step — `GET /rewards/balance`. */
export function PointsBalanceLine() {
  const { data, isLoading, error } = useRewardsBalanceQuery()
  if (isLoading) return <p className="text-[11px] text-muted-foreground">Checking your points…</p>
  if (error || !data) return <p className="text-[11px] text-muted-foreground">{apiErrorMessage(error)}</p>
  return (
    <p className="text-xs tnum">
      You have <span className="font-semibold">{pts(data.freePoints)}</span> free points
      <span className="text-muted-foreground"> · {pts(data.lockedPoints)} locked in campaigns</span>
    </p>
  )
}
