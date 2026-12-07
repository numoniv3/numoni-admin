'use client'

import type { CampaignResponseDto } from '@/lib/api/numoni/types/rewards'
import { fmtNaira } from '@/lib/format'
import { useApproveBudget, usePendingApproval, useRejectBudget } from '@/modules/ms/api/useRewardsAdmin'
import { fmtDate } from '@/modules/ms/components/campaigns/campaign-meta'
import { ActionSheet } from '@/modules/ms/components/shared/ActionForm'
import { RowButton, useSheet } from '@/modules/ms/components/shared/bits'
import { DataView } from '@/modules/ms/components/shared/DataView'
import { QueryView } from '@/modules/ms/components/shared/QueryView'

/**
 * Campaigns whose budget is above `requireApprovalAboveBudget`, oldest first.
 * Approving returns a campaign to the status it had; rejecting rolls the
 * budget back to the last approved amount and refunds the difference.
 */
export function ApprovalsTab() {
  const q = usePendingApproval()
  const approve = useApproveBudget()
  const reject = useRejectBudget()
  const sheet = useSheet<'approve' | 'reject', CampaignResponseDto>()
  const c = sheet.target

  return (
    <div>
      <QueryView query={q}>
        {(list) => (
          <DataView
            empty="No budgets waiting for approval."
            data={list.map((x) => ({
              id: x.id, name: x.name, merchantId: x.merchantId, budget: fmtNaira(x.totalBudget, 0),
              approvedSoFar: x.approvedBudget != null ? fmtNaira(x.approvedBudget, 0) : '—', running: x.startedAt ? 'Yes' : 'Not yet', updated: fmtDate(x.updatedAt),
            }))}
            columns={['name', 'merchantId', 'budget', 'approvedSoFar', 'running', 'updated']}
            rowActions={(r) => {
              const x = list.find((y) => y.id === r.id)!
              return (
                <>
                  <RowButton onClick={() => sheet.show('approve', x)}>Approve</RowButton>
                  <RowButton onClick={() => sheet.show('reject', x)}>Reject</RowButton>
                </>
              )
            }}
          />
        )}
      </QueryView>
      <p className="text-[11px] text-muted-foreground mt-3">If the merchant changes the budget while you review, the decision is refused — reload and decide again.</p>
      <ActionSheet
        open={sheet.is('approve')} onOpenChange={sheet.onOpenChange}
        title={`Approve · ${c?.name ?? ''}`} sub={c ? `${fmtNaira(c.totalBudget, 0)} for merchant ${c.merchantId}. The campaign returns to the status it had before.` : undefined}
        fields={[{ key: 'note', label: 'Note to the merchant', kind: 'textarea', wide: true, placeholder: 'Optional' }]}
        submitLabel="Approve budget" pending={approve.isPending}
        onSubmit={(v) => c && approve.mutate({ id: c.id, note: (v.note as string | undefined) || undefined }, { onSuccess: sheet.close })}
      />
      <ActionSheet
        open={sheet.is('reject')} onOpenChange={sheet.onOpenChange}
        title={`Reject · ${c?.name ?? ''}`} sub="The budget rolls back to the last approved amount (zero if never approved) and the difference returns to the merchant’s wallet."
        fields={[{ key: 'reason', label: 'Reason (shown to the merchant)', kind: 'textarea', wide: true, required: true }]}
        submitLabel="Reject budget" pending={reject.isPending}
        onSubmit={(v) => c && reject.mutate({ id: c.id, reason: String(v.reason ?? '') }, { onSuccess: sheet.close })}
      />
    </div>
  )
}
