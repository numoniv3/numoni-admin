import { NUMONI_ENDPOINTS } from './endpoints'
import { toCustomer, toIssuance, toMembership, toPage, toRewardEvent, toWalletTransaction } from './fintech.parse'
import * as fx from './mocks/fintech'
import { campaignEvaluationResponse, campaignResponse } from './mocks/rewards'
import { child, isObj, list, num, obj, str, tier } from './parse'
import { apiRead, apiSend, cast } from './request'
import type {
  CreateFintechConsumerDto, FintechConsumerKyc, FintechConsumerWallet, FintechCustomer, FintechIssuance, FintechListCampaignsParams,
  FintechListCustomersParams, FintechMembership, FintechPage, FintechRewardEvent, FintechRewardHistoryParams, FintechWalletTransaction,
  FintechWalletTransactionsParams, IssueFintechPointsDto, UpdateMembershipStatusDto,
} from './types/fintech'
import type { CampaignEvaluationResponseDto, CampaignResponseDto } from './types/rewards'

/*
 * The Fintech's customers, consumers and reward history, called with the
 * dashboard's login token (the Fintech's servers call the same routes with an
 * OAuth token). OAuth clients, IPs and notifications are in `developer.api.ts`.
 */

const E = NUMONI_ENDPOINTS.fintech
const customerFixture = (universalId: string) => fx.customersPayload.items.find((c) => c.universalId === universalId) ?? { ...fx.customersPayload.items[0], universalId }

/**
 * Customers linked to this Fintech's apps (plus legacy ones), by app, membership status and search.
 * @endpoint GET /fintech/customers
 */
export function listCustomers(params: FintechListCustomersParams = {}): Promise<FintechPage<FintechCustomer>> {
  return apiRead(E.customers, (raw) => toPage(raw, toCustomer, 'customers'), () => {
    const q = params.q?.toLowerCase()
    const items = fx.customersPayload.items.filter((c) =>
      (!params.status || c.memberships.some((m) => m.status === params.status)) && (!params.appId || c.memberships.some((m) => m.appId === params.appId))
      && (!q || [c.universalId, c.firstName, c.lastName, c.phone, c.email].some((v) => v?.toLowerCase().includes(q))))
    return { ...fx.customersPayload, items, total: items.length }
  }, { ...params })
}

/**
 * One customer's soft profile and memberships with this Fintech (`appId` narrows to one app).
 * @endpoint GET /fintech/customers/{universalId}
 */
export function getCustomer(universalId: string, appId: string): Promise<FintechCustomer> {
  return apiRead(E.customer(universalId), (raw) => toCustomer(obj(raw)), () => customerFixture(universalId), { appId })
}

/**
 * Suspends, closes or re-activates a customer's link to one app (not their global account).
 * @endpoint PATCH /fintech/customers/{universalId}/memberships/{appId}
 */
export function updateMembershipStatus(universalId: string, appId: string, body: UpdateMembershipStatusDto): Promise<FintechMembership> {
  return apiSend('PATCH', E.membership(universalId, appId), body, (raw) => toMembership(child(obj(raw), 'membership') ?? obj(raw)), () => {
    const m = customerFixture(universalId).memberships.find((x) => x.appId === appId)
    if (m) m.status = body.status
    return { appId, status: body.status }
  })
}

/**
 * Creates a CUSTOMER under one of this Fintech's apps, or links an existing one. 409 when the phone is in use.
 * @endpoint POST /fintech/customers
 */
export function createConsumer(body: CreateFintechConsumerDto): Promise<FintechCustomer> {
  return apiSend('POST', E.customers, body, (raw) => toCustomer(obj(raw)), () => {
    const row = {
      universalId: `USR_CUST_${crypto.randomUUID().slice(0, 8).toUpperCase()}`, firstName: body.firstName ?? '', lastName: body.lastName ?? '', phone: body.phone,
      email: body.email ?? '', kycStatus: 'T1', createdAt: new Date().toISOString(), memberships: [{ appId: body.appId, status: 'ACTIVE', joinedAt: new Date().toISOString() }],
    }
    fx.customersPayload.items.unshift(row)
    return row
  })
}

/**
 * A consumer this Fintech owns; `appId` narrows to one app.
 * @endpoint GET /fintech/customers/{universalId}
 */
export function getConsumer(universalId: string, appId: string): Promise<FintechCustomer> {
  return apiRead(E.customer(universalId), (raw) => toCustomer(obj(raw)), () => customerFixture(universalId), { appId })
}

/**
 * Read-only KYC snapshot: tier, verified flags, limits.
 * @endpoint GET /fintech/customers/{universalId}/kyc
 */
export function getConsumerKyc(universalId: string): Promise<FintechConsumerKyc> {
  return apiRead(E.customerKyc(universalId), (raw) => {
    const o = child(obj(raw), 'kyc') ?? obj(raw)
    const l = child(o, 'limits', 'account_limit', 'accountLimit') ?? {}
    return {
      universalId: str(o, 'universalId') ?? universalId, kycTier: tier(o.kycStatus ?? o.kycTier ?? o.tier), bvnVerified: o.bvnVerified === true,
      ninVerified: o.ninVerified === true, limits: { payin: num(l, 'payin', 'payinLimit') ?? 0, payout: num(l, 'payout', 'payoutLimit') ?? 0 },
    }
  }, () => ({ ...fx.consumerKycPayload, universalId, kycStatus: customerFixture(universalId).kycStatus }))
}

/**
 * Wallet balance of an owned consumer (created if missing).
 * @endpoint GET /fintech/customers/{universalId}/wallet
 */
export function getConsumerWallet(universalId: string, currency = 'NGN'): Promise<FintechConsumerWallet> {
  return apiRead(E.customerWallet(universalId), (raw) => {
    const o = child(obj(raw), 'wallet') ?? obj(raw)
    return { walletId: str(o, 'walletId', 'id', '_id') ?? null, currency: str(o, 'currency') ?? currency, balance: str(o, 'balance', 'availableBalance') ?? '0' }
  }, () => fx.consumerWalletPayload, { currency })
}

/**
 * Ledger rows of an owned consumer's wallet, by date range and credit/debit.
 * @endpoint GET /fintech/customers/{universalId}/wallet/transactions
 */
export function listConsumerWalletTransactions(universalId: string, params: FintechWalletTransactionsParams = {}): Promise<FintechWalletTransaction[]> {
  return apiRead(E.customerWalletTransactions(universalId), (raw) => list(raw, 'transactions', 'items', 'data').map((x) => toWalletTransaction(obj(x))), () => fx.walletTransactionsPayload, { ...params })
}

/**
 * Runs campaign evaluation for a customer's purchase; POINTS debit the Fintech's wallet on delivery.
 * @endpoint POST /fintech/points/issue
 */
export function issuePoints(body: IssueFintechPointsDto): Promise<CampaignEvaluationResponseDto> {
  return apiSend('POST', E.pointsIssue, body, cast<CampaignEvaluationResponseDto>, () => ({
    ...campaignEvaluationResponse, transactionRef: body.transactionRef, customerUniversalId: body.customerUniversalId, evaluatedAt: new Date().toISOString(),
  }))
}

/**
 * This Fintech's reward campaigns.
 * @endpoint GET /fintech/campaigns
 */
export function listCampaigns(params: FintechListCampaignsParams = {}): Promise<CampaignResponseDto[]> {
  return apiRead(E.campaigns, (raw) => list(raw, 'campaigns', 'items', 'data').filter(isObj) as unknown as CampaignResponseDto[], () => [campaignResponse], { ...params })
}

/**
 * Award events derived from this Fintech's issuances.
 * @endpoint GET /fintech/rewards/events
 */
export function listRewardEvents(params: FintechRewardHistoryParams = {}): Promise<FintechPage<FintechRewardEvent>> {
  return apiRead(E.rewardEvents, (raw) => toPage(raw, toRewardEvent, 'events', 'rewardEvents'), () => fx.rewardEventsPayload, { ...params })
}

/**
 * This Fintech's `POR_…` issuance history.
 * @endpoint GET /fintech/rewards/issuances
 */
export function listIssuances(params: FintechRewardHistoryParams = {}): Promise<FintechPage<FintechIssuance>> {
  return apiRead(E.rewardIssuances, (raw) => toPage(raw, toIssuance, 'issuances'), () => fx.issuancesPayload, { ...params })
}
