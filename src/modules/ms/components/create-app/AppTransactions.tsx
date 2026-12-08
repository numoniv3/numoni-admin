'use client'

import { useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAppTransactionStats, useAppTransactions } from '@/modules/ms/api/useCreateApp'
import { Pager, pageInfo } from '@/modules/ms/components/shared/bits'
import { DataView, listOf } from '@/modules/ms/components/shared/DataView'

const ALL = '__all__'

function StatTiles({ data }: { data: unknown }) {
  const tiles: [string, number][] = []
  const walk = (o: unknown, prefix = '') => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return
    for (const [k, v] of Object.entries(o as Record<string, unknown>)) {
      const label = `${prefix}${k}`.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
      if (typeof v === 'number') tiles.push([label, v])
      else if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) tiles.push([label, Number(v)])
      else if (!prefix) walk(v, `${k} `)
    }
  }
  walk(data)
  if (!tiles.length) return null
  return (
    <div className="grid grid-cols-2 gap-2">
      {tiles.slice(0, 8).map(([label, n]) => (
        <div key={label} className="rounded-xl border p-3"><div className="text-[11px] text-muted-foreground truncate">{label}</div><div className="text-lg font-bold tnum">{n.toLocaleString()}</div></div>
      ))}
    </div>
  )
}

/** One white-label app's payments: stats, type/status filters and a paged list. */
export function AppTransactions({ id }: { id: string }) {
  const [type, setType] = useState(ALL)
  const [status, setStatus] = useState(ALL)
  const [page, setPage] = useState(1)
  const stats = useAppTransactionStats(id)
  const q = useAppTransactions(id, { page, limit: 20, type: type === ALL ? undefined : (type as 'credit'), status: status === ALL ? undefined : (status as 'pending') })
  const rows = listOf(q.data) ?? []
  return (
    <div className="space-y-4">
      <StatTiles data={stats.data} />
      <div className="flex gap-2">
        <Select value={type} onValueChange={(v) => { setType(v); setPage(1) }}><SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value={ALL}>All types</SelectItem><SelectItem value="credit">Credits</SelectItem><SelectItem value="debit">Debits</SelectItem></SelectContent></Select>
        <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1) }}><SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value={ALL}>All statuses</SelectItem>{['pending', 'completed', 'failed', 'cancelled'].map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent></Select>
      </div>
      {q.isLoading ? <div className="text-xs text-muted-foreground animate-pulse">Loading…</div> : (
        <>
          <DataView data={rows} empty="No transactions yet" columns={['reference', 'type', 'amount', 'status', 'description', 'createdAt']} />
          <Pager page={page} setPage={setPage} {...pageInfo(q.data, page, 20)} />
        </>
      )}
    </div>
  )
}
