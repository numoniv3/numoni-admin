import type { ApiKey, ApiKeyAuditEntry } from '../types/api-keys'

/** What `GET /api-keys` answers offline — one server key and one app key. */
export const apiKeys: ApiKey[] = [
  {
    reference: 'CRE_01JDEMO0SK1', name: 'Production backend', kind: 'SECRET', environment: 'TEST', prefix: 'nm_sk_test_3f9a',
    scopes: ['campaigns:read', 'campaigns:write', 'rewards:read', 'rewards:write', 'evaluations:write', 'customers:read', 'customers:write', 'webhooks:write'],
    allowedIps: ['203.0.113.10'], status: 'ACTIVE', createdByUniversalId: 'usr_demo', createdAt: '2026-12-01T09:00:00.000Z',
    rotatedAt: null, revokedAt: null, lastUsedAt: '2026-12-04T08:12:00.000Z', lastUsedIp: '203.0.113.10',
  },
  {
    reference: 'CRE_01JDEMO0PK1', name: 'Mobile app', kind: 'PUBLISHABLE', environment: 'TEST', prefix: 'nm_pk_test_8c21',
    scopes: ['offers:read', 'customer:read'], allowedIps: [], status: 'ACTIVE', createdByUniversalId: 'usr_demo', createdAt: '2026-12-01T09:05:00.000Z',
    rotatedAt: null, revokedAt: null, lastUsedAt: null, lastUsedIp: null,
  },
]

export const apiKeyAudit: ApiKeyAuditEntry[] = [
  { id: 'aud_2', action: 'CREATED', keyReference: 'CRE_01JDEMO0PK1', actorUniversalId: 'usr_demo', createdAt: '2026-12-01T09:05:00.000Z' },
  { id: 'aud_1', action: 'CREATED', keyReference: 'CRE_01JDEMO0SK1', actorUniversalId: 'usr_demo', createdAt: '2026-12-01T09:00:00.000Z' },
]
