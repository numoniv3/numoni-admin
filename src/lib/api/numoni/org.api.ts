import { NUMONI_ENDPOINTS } from './endpoints'
import { apiGet, apiRead, apiSend, identity } from './request'
import { child, isObj, list, num, obj, str, tier, type Obj } from './parse'
import { orgCardOrders, orgIssuedCards, orgs } from './mocks/org'
import type {
  OrgCardOrder, OrgCompliance, OrgId, OrgIssuedCard, OrgKycTier, OrgKycUpgradeBody, OrgProfile, OrgSubmittedDocument, OrgTeamMember, OrgUnit,
} from './types/org'

const E = NUMONI_ENDPOINTS.org

export interface OrgSettings {
  profile: OrgProfile
  units: OrgUnit[]
  team: OrgTeamMember[]
}

/**
 * Business profile, the units staff can be scoped to, and the team.
 * @endpoint GET /orgs/{orgId}/settings
 */
export function getOrgSettings(orgId: OrgId): Promise<OrgSettings> {
  return apiGet(E.settings(orgId), () => ({ profile: orgs[orgId].profile, units: orgs[orgId].units, team: orgs[orgId].team }))
}

// ── Compliance ───────────────────────────────────────────────────────────────

/** The ladder until an admin changes it (`PUT /admin/kyc/org-tiers`). */
export const DEFAULT_ORG_KYC_TIERS: OrgKycTier[] = [
  { tier: 1, name: 'Starter', customersCap: 500, txnsMonthCap: 2_000_000, withdrawalCap: 100_000, needs: 'Business name + phone OTP', documentLabel: 'Business registration (phone + OTP)' },
  { tier: 2, name: 'Verified', customersCap: 5_000, txnsMonthCap: 25_000_000, withdrawalCap: 5_000_000, needs: 'CAC certificate + BVN', documentLabel: 'CAC certificate + BVN' },
  { tier: 3, name: 'Enterprise', customersCap: null, txnsMonthCap: null, withdrawalCap: null, needs: 'Director ID + proof of address', documentLabel: 'Director ID + proof of address' },
]

/**
 * A cap: a positive number; `null`, `0`, `-1` or "Unlimited" mean unlimited.
 * A cap the payload leaves out keeps the tier's default.
 */
const cap = (o: Obj, fallback: number | null, ...keys: string[]): number | null => {
  if (!keys.some((k) => k in o)) return fallback
  const n = num(o, ...keys)
  return n !== undefined && n > 0 ? n : null
}

/** One ladder rung from Compliance (`tiers[]` of the org snapshot or of `/admin/kyc/org-tiers`). */
export function toOrgKycTier(raw: unknown): OrgKycTier {
  const o = obj(raw)
  const t = tier(o.tier ?? o.level ?? o.kycTier)
  const fallback = DEFAULT_ORG_KYC_TIERS[t - 1]
  const caps = child(o, 'caps', 'limits') ?? o
  return {
    tier: t,
    name: str(o, 'name', 'label', 'title') ?? fallback.name,
    customersCap: cap(caps, fallback.customersCap, 'customersCap', 'customers', 'maxCustomers'),
    txnsMonthCap: cap(caps, fallback.txnsMonthCap, 'txnsMonthCap', 'txnsMonth', 'monthlyTransactions', 'transactionsMonthCap'),
    withdrawalCap: cap(caps, fallback.withdrawalCap, 'withdrawalCap', 'withdrawal', 'maxWithdrawal', 'transferCap'),
    needs: str(o, 'needs', 'requires', 'requirement', 'requirements') ?? fallback.needs,
    documentLabel: str(o, 'documentLabel', 'documents', 'document') ?? fallback.documentLabel,
  }
}

/** The three rungs in order; a missing rung keeps its default. */
export function toOrgKycTiers(raw: unknown): OrgKycTier[] {
  const parsed = list(raw, 'tiers', 'ladder', 'tierLadder').filter(isObj).map(toOrgKycTier)
  return DEFAULT_ORG_KYC_TIERS.map((d) => parsed.find((t) => t.tier === d.tier) ?? d)
}

const toDocument = (raw: unknown): OrgSubmittedDocument => {
  const o = obj(raw)
  return {
    label: str(o, 'label', 'name', 'document', 'doc', 'type') ?? 'Document',
    submittedAt: str(o, 'submittedAt', 'submitted', 'date', 'createdAt'),
    status: str(o, 'status', 'state') ?? 'Submitted',
  }
}

/** `nextUnlock` arrives as copy or as `{ text | copy | description }`. */
const copyOf = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() ? v : isObj(v) ? str(v, 'text', 'copy', 'description', 'message') : undefined

/**
 * The Compliance snapshot. The Gateway leaves it untyped, so each section is
 * read defensively and a missing one falls back to what the screen can derive.
 */
export function toOrgCompliance(raw: unknown, entityFallback = ''): OrgCompliance {
  const o = obj(raw)
  const usage = obj(o.usage)
  const current = child(o, 'currentTier')
  const kyc = o.kycTier ?? current?.tier ?? current?.level
  const docs = Array.isArray(o.submittedDocuments) ? o.submittedDocuments : Array.isArray(o.documents) ? o.documents : undefined
  return {
    entityName: str(o, 'entityName', 'name', 'businessName') ?? entityFallback,
    title: str(o, 'pageTitle', 'title'),
    subtitle: str(o, 'pageSubtitle', 'subtitle'),
    kycTier: kyc === undefined || kyc === null ? undefined : tier(kyc),
    usage: {
      customers: num(usage, 'customers', 'customersOnboarded') ?? 0,
      txnsMonth: num(usage, 'txnsMonth', 'transactionsMonth', 'monthlyTransactions') ?? 0,
      largestWithdrawal: num(usage, 'largestWithdrawal', 'maxWithdrawal') ?? 0,
    },
    tiers: toOrgKycTiers(o.tiers ?? o.ladder ?? o.tierLadder),
    documents: docs?.map(toDocument),
    nextUnlock: copyOf(o.nextUnlock),
  }
}

/**
 * The org's KYC tier, its ladder (caps from the admin policy), usage against
 * the caps, submitted documents and next-unlock copy.
 * @endpoint GET /orgs/{orgId}/compliance
 */
export function getOrgCompliance(orgId: OrgId): Promise<OrgCompliance> {
  const org = orgs[orgId]
  return apiRead(E.compliance(orgId), (raw) => toOrgCompliance(raw, org.displayName), () => ({
    entityName: org.displayName,
    usage: org.usage,
    tiers: DEFAULT_ORG_KYC_TIERS,
  }))
}

/**
 * Raises the org's KYC tier — Compliance verifies with Prembly and Auth applies
 * the new tier on success (re-read the session after). Tier 2: `{ cac, bvn }`;
 * Tier 3: `{ directorIdUrl, addressProofUrl }` (HTTPS).
 * @endpoint POST /orgs/{orgId}/compliance
 */
export function upgradeOrgCompliance(orgId: OrgId, body: OrgKycUpgradeBody): Promise<unknown> {
  return apiSend('POST', E.compliance(orgId), body, identity, () => ({ verified: true, provider: 'Prembly', targetTier: 'cac' in body ? 'T2' : 'T3' }))
}

export interface OrgRewardCards {
  brandName: string
  orders: OrgCardOrder[]
  cards: OrgIssuedCard[]
}

/**
 * Physical reward-card print orders and the cards issued to customers.
 * @endpoint GET /orgs/{orgId}/reward-cards
 */
export function getOrgRewardCards(orgId: OrgId): Promise<OrgRewardCards> {
  const brandName = orgs[orgId].displayName
  return apiGet(E.rewardCards(orgId), () => ({ brandName, orders: orgCardOrders(brandName), cards: orgIssuedCards('CRD') }))
}
