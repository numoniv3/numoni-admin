/**
 * Fintech API keys (`/api-keys`) and sub-admin permissions
 * (`/sub-admins/{id}/permissions`) on the Gateway's Auth routes. Not in
 * `specs/numoni.json` yet: shapes follow the backend's Frontend update of
 * December 2026. Only FINTECH_MERCHANT accounts (and the deprecated
 * ENTERPRISE_MERCHANT) at Tier 2+ may use them; anyone else gets a 403 whose
 * message is meant to be shown as is.
 */

/** SECRET (`nm_sk_…`) is for the fintech's servers only; PUBLISHABLE (`nm_pk_…`) may ship in its app. */
export type ApiKeyKind = 'SECRET' | 'PUBLISHABLE'

export const SECRET_KEY_SCOPES = [
  'campaigns:read', 'campaigns:write', 'rewards:read', 'rewards:write', 'evaluations:write', 'customers:read', 'customers:write', 'webhooks:write',
] as const
export const PUBLISHABLE_KEY_SCOPES = ['offers:read', 'customer:read'] as const
export type ApiKeyScope = (typeof SECRET_KEY_SCOPES)[number] | (typeof PUBLISHABLE_KEY_SCOPES)[number]

/** At most this many active keys per fintech. */
export const MAX_ACTIVE_API_KEYS = 20

/** A key as listed — never the key itself. */
export interface ApiKey {
  /** `CRE_…` */
  reference: string
  name: string
  kind: ApiKeyKind
  /** LIVE on production (`nm_sk_live_…`), TEST on staging (`nm_sk_test_…`). */
  environment: 'LIVE' | 'TEST' | string
  /** First characters of the key, to tell keys apart, e.g. `nm_sk_live_3f9a`. */
  prefix: string
  scopes: string[]
  /** Secret keys only; empty means any address. */
  allowedIps: string[]
  status: 'ACTIVE' | 'REVOKED' | string
  createdByUniversalId: string
  createdAt: string
  rotatedAt: string | null
  revokedAt: string | null
  lastUsedAt: string | null
  lastUsedIp: string | null
}

/** Create / rotate response: the key view plus the full key, shown once. */
export interface IssuedApiKey extends ApiKey {
  key: string
  warning?: string
}

/** `POST /api-keys` body. Scopes default to every scope of the kind. */
export interface CreateApiKeyDto {
  name: string
  kind: ApiKeyKind
  scopes?: ApiKeyScope[]
  /** IPv4 / IPv6; secret keys only. */
  allowedIps?: string[]
}

/** `PATCH /api-keys/{reference}` body. `allowedIps` replaces the list; `[]` removes it (secret keys only). */
export interface UpdateApiKeyDto {
  name?: string
  allowedIps?: string[]
}

/** One line of `GET /api-keys/audit`: who created, changed, revoked or rotated a key, or changed permissions. */
export interface ApiKeyAuditEntry {
  id: string
  action: string
  keyReference?: string
  actorUniversalId?: string
  detail?: string
  createdAt: string
}

/** `GET|PUT /sub-admins/{universalId}/permissions`. Today the only permission is `api_keys`. */
export interface SubAdminPermissions {
  universalId: string
  permissions: string[]
}
