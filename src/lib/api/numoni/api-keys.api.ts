import { NUMONI_ENDPOINTS } from './endpoints'
import * as fx from './mocks/api-keys'
import { list, obj, str } from './parse'
import { apiRead, apiSend, cast } from './request'
import type { ApiKey, ApiKeyAuditEntry, CreateApiKeyDto, IssuedApiKey, SubAdminPermissions, UpdateApiKeyDto } from './types/api-keys'

/*
 * Fintech API keys and sub-admin permissions (Auth routes on the Gateway),
 * called with the dashboard's own login token. They replace the deprecated
 * `/credentials/enterprise/*` pair. The dashboard never calls `/partner/v1/*`
 * — that's for the fintech's servers, authenticated with these keys.
 */

const E = NUMONI_ENDPOINTS.apiKeys

const prefixFor = (kind: CreateApiKeyDto['kind']) => (kind === 'SECRET' ? 'nm_sk_test_' : 'nm_pk_test_')

function issue(base: ApiKey): IssuedApiKey {
  const random = crypto.randomUUID().replace(/-/g, '')
  const key = `${prefixFor(base.kind)}${random}`
  return { ...base, prefix: key.slice(0, 15), key, warning: 'Copy this key now. You will not see it again.' }
}

/**
 * Key views, newest first — never the key itself.
 * @endpoint GET /api-keys
 */
export function listApiKeys(): Promise<ApiKey[]> {
  return apiRead(E.keys, (raw) => list(raw, 'keys', 'apiKeys') as ApiKey[], () => fx.apiKeys)
}

/**
 * Creates a key; the response carries the full `key` once. 403 for accounts
 * that may not hold keys (not a fintech, below Tier 2, or a sub-admin without
 * `api_keys`) — show the message as is.
 * @endpoint POST /api-keys
 */
export function createApiKey(body: CreateApiKeyDto): Promise<IssuedApiKey> {
  return apiSend('POST', E.keys, body, cast<IssuedApiKey>, () => issue({
    ...fx.apiKeys[0], reference: `CRE_${crypto.randomUUID().slice(0, 8).toUpperCase()}`, name: body.name, kind: body.kind,
    scopes: body.scopes ?? [], allowedIps: body.kind === 'SECRET' ? body.allowedIps ?? [] : [], createdAt: new Date().toISOString(), lastUsedAt: null, lastUsedIp: null,
  }))
}

/**
 * Renames a key or replaces its IP allowlist (secret keys only; `[]` removes it).
 * @endpoint PATCH /api-keys/{reference}
 */
export function updateApiKey(reference: string, body: UpdateApiKeyDto): Promise<ApiKey> {
  return apiSend('PATCH', E.key(reference), body, cast<ApiKey>, () => ({ ...(fx.apiKeys.find((k) => k.reference === reference) ?? fx.apiKeys[0]), ...body }))
}

/**
 * Revokes a key; it stops working within about 60 seconds.
 * @endpoint POST /api-keys/{reference}/revoke
 */
export function revokeApiKey(reference: string): Promise<ApiKey> {
  return apiSend('POST', E.revoke(reference), undefined, cast<ApiKey>, () => ({
    ...(fx.apiKeys.find((k) => k.reference === reference) ?? fx.apiKeys[0]), status: 'REVOKED', revokedAt: new Date().toISOString(),
  }))
}

/**
 * Replaces a key: the old one stops, the new one keeps the name, scopes and
 * IPs and comes back once in `key`.
 * @endpoint POST /api-keys/{reference}/rotate
 */
export function rotateApiKey(reference: string): Promise<IssuedApiKey> {
  return apiSend('POST', E.rotate(reference), undefined, cast<IssuedApiKey>, () => issue({
    ...(fx.apiKeys.find((k) => k.reference === reference) ?? fx.apiKeys[0]), rotatedAt: new Date().toISOString(),
  }))
}

/**
 * Who created, changed, revoked or rotated keys, and permission changes.
 * @endpoint GET /api-keys/audit
 */
export function listApiKeyAudit(limit = 50): Promise<ApiKeyAuditEntry[]> {
  return apiRead(
    E.audit,
    (raw) => list(raw, 'entries', 'audit', 'events').map((x, i): ApiKeyAuditEntry => {
      const o = obj(x)
      return {
        id: str(o, 'id', '_id', 'reference') ?? String(i),
        action: str(o, 'action', 'event', 'type') ?? '',
        keyReference: str(o, 'keyReference', 'reference', 'credentialReference'),
        actorUniversalId: str(o, 'actorUniversalId', 'actorId', 'byUniversalId', 'universalId'),
        detail: str(o, 'detail', 'details', 'message', 'note'),
        createdAt: str(o, 'createdAt', 'at', 'timestamp') ?? '',
      }
    }),
    () => fx.apiKeyAudit,
    { limit },
  )
}

/**
 * A sub-admin's permissions (owner or Platform Admin only).
 * @endpoint GET /sub-admins/{universalId}/permissions
 */
export function getSubAdminPermissions(universalId: string): Promise<SubAdminPermissions> {
  return apiRead(
    E.subAdminPermissions(universalId),
    (raw) => {
      const o = obj(raw)
      return { universalId: str(o, 'universalId') ?? universalId, permissions: Array.isArray(o.permissions) ? o.permissions.filter((p): p is string => typeof p === 'string') : [] }
    },
    () => ({ universalId, permissions: [] }),
  )
}

/**
 * Replaces a sub-admin's permissions (`[]` removes all). Today: `api_keys`.
 * @endpoint PUT /sub-admins/{universalId}/permissions
 */
export function setSubAdminPermissions(universalId: string, permissions: string[]): Promise<SubAdminPermissions> {
  return apiSend('PUT', E.subAdminPermissions(universalId), { permissions }, cast<SubAdminPermissions>, () => ({ universalId, permissions }))
}
