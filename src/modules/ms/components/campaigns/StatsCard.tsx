'use client'

import { fmtNaira } from '@/lib/format'
import { useCampaignStatsQuery } from '@/modules/ms/api/useCampaignQueries'

/** `GET …/stats` — what the campaign has done so far. */
export function StatsCard({ campaignId }: { campaignId: string }) {
  const { data: s, isLoading, isError } = useCampaignStatsQuery(campaignId)

  if (isLoading) return <div className="rounded-2xl border p-4 text-xs text-muted-foreground">Loading stats…</div>
  if (isError || !s) return <div className="rounded-2xl border p-4 text-xs text-muted-foreground">Couldn’t load the stats.</div>

  const tiles: [string, string][] = [
    ['Purchases checked', s.purchasesEvaluated.toLocaleString()],
    ['Rewards issued', `${s.rewardsIssued.toLocaleString()}${s.rewardsReversed ? ` (${s.rewardsReversed} reversed)` : ''}`],
    ['Customers rewarded', s.uniqueCustomers.toLocaleString()],
    ['Net points', s.netPoints.toLocaleString()],
    ['Budget spent', fmtNaira(s.budgetSpent, 0)],
    ['Budget left', fmtNaira(s.budgetRemaining, 0)],
  ]
  const owed = s.prizesOutstanding.COUPON + s.prizesOutstanding.GIFT + s.prizesOutstanding.RAFFLE_DRAW

  return (
    <div className="rounded-2xl border overflow-hidden">
      <div className="px-4 py-3 border-b label-caps">Performance</div>
      <div className="grid grid-cols-3 divide-x divide-y">
        {tiles.map(([k, v]) => (
          <div key={k} className="p-3">
            <div className="text-[10px] label-caps">{k}</div>
            <div className="text-sm font-semibold tnum mt-0.5">{v}</div>
          </div>
        ))}
      </div>
      {owed > 0 && (
        <div className="px-4 py-2.5 border-t text-xs text-muted-foreground tnum">
          Still to hand over: {s.prizesOutstanding.COUPON} coupon{s.prizesOutstanding.COUPON === 1 ? '' : 's'}, {s.prizesOutstanding.GIFT} gift{s.prizesOutstanding.GIFT === 1 ? '' : 's'}, {s.prizesOutstanding.RAFFLE_DRAW} raffle win{s.prizesOutstanding.RAFFLE_DRAW === 1 ? '' : 's'}
        </div>
      )}
    </div>
  )
}
