import { child, fullName, list, num, obj, str, tier, type Obj } from './parse'
import type { FintechCustomer, FintechIssuance, FintechMembership, FintechPage, FintechRewardEvent, FintechWalletTransaction } from './types/fintech'

/* Lenient parsers for the untyped `/fintech/*` responses. */

const s = (o: Obj, ...keys: string[]) => str(o, ...keys) ?? null
const n = (o: Obj, ...keys: string[]) => num(o, ...keys) ?? null

/** `{ items | data | <key>, total, page, limit }` or a bare array. */
export function toPage<T>(raw: unknown, row: (o: Obj) => T, ...keys: string[]): FintechPage<T> {
  const o = obj(raw)
  const meta = child(o, 'meta', 'pagination') ?? o
  const items = list(raw, ...keys, 'items', 'data', 'results').map((x) => row(obj(x)))
  return { items, total: num(meta, 'total', 'totalCount', 'count') ?? items.length, page: num(meta, 'page', 'currentPage') ?? 1, limit: num(meta, 'limit', 'pageSize') ?? items.length }
}

export const toMembership = (o: Obj): FintechMembership => ({ appId: str(o, 'appId') ?? '', status: str(o, 'status') ?? 'ACTIVE', joinedAt: s(o, 'joinedAt', 'createdAt') })

export function toCustomer(raw: Obj): FintechCustomer {
  const o = { ...raw, ...(child(raw, 'customer', 'consumer', 'profile', 'user') ?? {}) }
  return {
    universalId: str(o, 'universalId', 'userID', 'userId', 'id') ?? '',
    name: fullName(o) ?? null,
    firstName: s(o, 'firstName'),
    lastName: s(o, 'lastName'),
    phone: s(o, 'phone'),
    email: s(o, 'email'),
    kycTier: tier(o.kycStatus ?? o.kycTier),
    memberships: list(raw.memberships ?? o.memberships, 'memberships').map((m) => toMembership(obj(m))),
    createdAt: s(o, 'createdAt'),
  }
}

export const toWalletTransaction = (o: Obj): FintechWalletTransaction => ({
  id: str(o, 'id', '_id', 'reference') ?? '',
  type: str(o, 'type', 'direction', 'entryType') ?? '',
  amount: num(o, 'amount', 'points') ?? 0,
  reference: s(o, 'reference', 'ref'),
  description: s(o, 'description', 'narration'),
  balanceAfter: n(o, 'balanceAfter', 'after'),
  createdAt: s(o, 'createdAt'),
})

export const toIssuance = (o: Obj): FintechIssuance => ({
  reference: str(o, 'reference', 'issuanceReference', 'id') ?? '',
  campaignId: s(o, 'campaignId'),
  campaignName: s(o, 'campaignName') ?? s(child(o, 'campaign') ?? {}, 'name'),
  customerUniversalId: s(o, 'customerUniversalId', 'universalId'),
  transactionRef: s(o, 'transactionRef'),
  rewardType: s(o, 'rewardType', 'type'),
  points: n(o, 'points', 'pointsAwarded', 'amount'),
  status: str(o, 'status') ?? '',
  createdAt: s(o, 'createdAt', 'issuedAt'),
})

export const toRewardEvent = (o: Obj): FintechRewardEvent => ({
  id: str(o, 'id', '_id', 'eventId') ?? '',
  type: str(o, 'type', 'eventType', 'event') ?? '',
  issuanceReference: s(o, 'issuanceReference', 'reference'),
  campaignId: s(o, 'campaignId'),
  customerUniversalId: s(o, 'customerUniversalId', 'universalId'),
  points: n(o, 'points', 'amount'),
  status: s(o, 'status'),
  createdAt: s(o, 'createdAt', 'occurredAt'),
})
