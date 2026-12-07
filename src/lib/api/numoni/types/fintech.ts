/*
 * Fintech dashboard routes on the Gateway (`/fintech/customers`,
 * `/fintech/consumers`, `/fintech/points/issue`, `/fintech/campaigns`,
 * `/fintech/rewards/*`), called with the Fintech's login token. The spec types
 * the request DTOs but not the responses; these are what `fintech.api.ts`
 * normalises each payload to. Soft PII only — never BVN/NIN/PIN.
 */

export const FINTECH_MEMBERSHIP_STATUSES = ['ACTIVE', 'SUSPENDED', 'PENDING', 'CLOSED'] as const
export type FintechMembershipStatus = (typeof FINTECH_MEMBERSHIP_STATUSES)[number]

/** A customer's link to one of this Fintech's white-label apps. */
export interface FintechMembership {
  appId: string
  status: FintechMembershipStatus | (string & {})
  joinedAt: string | null
}

export interface FintechCustomer {
  universalId: string
  name: string | null
  firstName: string | null
  lastName: string | null
  phone: string | null
  email: string | null
  kycTier: 1 | 2 | 3
  memberships: FintechMembership[]
  createdAt: string | null
}

export interface FintechPage<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

/** Query of `GET /fintech/customers`. */
export interface FintechListCustomersParams {
  appId?: string
  status?: FintechMembershipStatus
  /** Phone, email, name or universalId substring. */
  q?: string
  page?: number
  limit?: number
}

/** `UpdateMembershipStatusDto` — this app only; the global account status is a Platform Admin call. */
export interface UpdateMembershipStatusDto {
  status: 'ACTIVE' | 'SUSPENDED' | 'CLOSED'
}

/** `CreateFintechConsumerDto` — creates a CUSTOMER under the app, or links an existing one (409 if in use). */
export interface CreateFintechConsumerDto {
  /** Full international format, e.g. `+2348012345678`. */
  phone: string
  appId: string
  firstName?: string
  lastName?: string
  email?: string
  /** Text the customer a code so they can verify (Tier 1). Default true. */
  sendOtp?: boolean
}

export interface FintechConsumerKyc {
  universalId: string
  kycTier: 1 | 2 | 3
  bvnVerified: boolean
  ninVerified: boolean
  limits: { payin: number; payout: number }
}

export interface FintechConsumerWallet {
  walletId: string | null
  currency: string
  /** Decimal string, as the Wallet MS returns it. */
  balance: string
}

/** Query of `GET /fintech/consumers/{universalId}/wallet/transactions`. */
export interface FintechWalletTransactionsParams {
  from?: string
  to?: string
  type?: 'credit' | 'debit'
  walletId?: string
  limit?: number
  offset?: number
}

export interface FintechWalletTransaction {
  id: string
  type: string
  amount: number
  reference: string | null
  description: string | null
  balanceAfter: number | null
  createdAt: string | null
}

/** `IssueFintechPointsDto` — runs campaign evaluation for a purchase. */
export interface IssueFintechPointsDto {
  customerUniversalId: string
  transactionRef: string
  transactionAmount: number
  skuIds?: string[]
  /** Customer event date for EVENT rewards (any year). */
  eventDate?: string
}

/** Query of `GET /fintech/campaigns`. */
export interface FintechListCampaignsParams {
  status?: string
  limit?: number
}

/** Query of `GET /fintech/rewards/events` and `/fintech/rewards/issuances`. */
export interface FintechRewardHistoryParams {
  customerUniversalId?: string
  campaignId?: string
  status?: string
  from?: string
  to?: string
  limit?: number
  page?: number
}

/** A `POR_…` issuance. */
export interface FintechIssuance {
  reference: string
  campaignId: string | null
  campaignName: string | null
  customerUniversalId: string | null
  transactionRef: string | null
  rewardType: string | null
  points: number | null
  status: string
  createdAt: string | null
}

/** An award event derived from issuances. */
export interface FintechRewardEvent {
  id: string
  type: string
  issuanceReference: string | null
  campaignId: string | null
  customerUniversalId: string | null
  points: number | null
  status: string | null
  createdAt: string | null
}
