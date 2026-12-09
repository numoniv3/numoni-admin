// ── Organisation console types (reseller / brand / enterprise) ──────────────

export type OrgId = 'reseller' | 'brand' | 'enterprise'

// ── REWARD CARDS (order + issued tracking) ───────────────────────────────────
export interface OrgCardOrder { id: string; design: string; quantity: number; unitPrice: number; total: number; status: 'Pending' | 'In production' | 'Delivered'; created: string }

export interface OrgIssuedCard { id: string; serial: string; holder: string; customerId: string; status: 'Active' | 'Frozen'; txns: number; totalSpent: number; lastUsed: string; issuedOn: string }

// ── SETTINGS (profile + security + team & access) ────────────────────────────
export interface OrgTeamMember { id: string; name: string; phone: string; role: 'Owner' | 'Manager' | 'Cashier' | 'Analyst'; unitId?: string; permissions: string[]; status: 'Active' | 'Invited'; added: string }

export const ORG_PERMISSIONS = ['Process sales', 'Issue refunds', 'View transactions', 'Manage rewards', 'Manage team', 'Export data'] as const

export interface OrgProfile {
  name: string
  what: string
  phone: string
  email: string
  address: string
  location: string
  whatOptions: [string, string][]
  locationOptions: [string, string][]
}

/** A branch, region, outlet or campaign a team member can be scoped to. */
export interface OrgUnit {
  id: string
  name: string
  location?: string
}

export interface OrgComplianceUsage {
  customers: number
  txnsMonth: number
  largestWithdrawal: number
}

// ── COMPLIANCE (org KYC tiers — `GET/POST /orgs/{orgId}/compliance`) ─────────

/**
 * One rung of the organisation KYC ladder. The caps are the admin-configurable
 * policy (`GET/PUT /admin/kyc/org-tiers`); `null` means unlimited.
 */
export interface OrgKycTier {
  tier: 1 | 2 | 3
  name: string
  customersCap: number | null
  txnsMonthCap: number | null
  withdrawalCap: number | null
  /** What the tier asks for, e.g. "CAC certificate + BVN". */
  needs: string
  /** How the tier's evidence is listed under submitted documents. */
  documentLabel: string
}

export interface OrgSubmittedDocument {
  label: string
  submittedAt?: string
  status: string
}

/** The org Compliance screen: tier, ladder, usage against caps, documents. */
export interface OrgCompliance {
  entityName: string
  title?: string
  subtitle?: string
  /** From Compliance; the screen falls back to the session token's tier. */
  kycTier?: 1 | 2 | 3
  usage: OrgComplianceUsage
  tiers: OrgKycTier[]
  /** `undefined` when Compliance doesn't list them — the screen derives them from the tier. */
  documents?: OrgSubmittedDocument[]
  nextUnlock?: string
}

/**
 * `POST /orgs/{orgId}/compliance` — verified with Prembly. Tier 2: CAC + the
 * director's 11-digit BVN. Tier 3: HTTPS links to the director's ID and a
 * proof of address (uploaded to `/media/upload` first).
 */
export type OrgKycUpgradeBody =
  | { cac: string; bvn: string }
  | { directorIdUrl: string; addressProofUrl: string }
