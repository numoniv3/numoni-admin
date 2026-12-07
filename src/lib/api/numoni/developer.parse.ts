import { child, isObj, list, num, obj, str, type Obj } from './parse'
import {
  MAX_IP_ENTRIES, type DeveloperPanel, type DocsResource, type FintechDeveloper, type IpWhitelist, type NotificationChannel, type OAuthClient,
  type OAuthScopeInfo,
} from './types/developer'

/* Lenient parsers for the untyped Developer-section responses. */

const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
const orNull = (o: Obj, ...keys: string[]) => str(o, ...keys) ?? null
const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback)

export const toClient = (x: unknown): OAuthClient => {
  const o = obj(x)
  return {
    reference: str(o, 'reference', 'id') ?? str(o, 'client_id') ?? '', client_id: str(o, 'client_id', 'clientId') ?? '',
    client_secret_prefix: orNull(o, 'client_secret_prefix', 'clientSecretPrefix'), scopes: strs(o.scopes), status: str(o, 'status') ?? 'ACTIVE',
    name: orNull(o, 'name'), createdAt: orNull(o, 'createdAt'), rotatedAt: orNull(o, 'rotatedAt'), revokedAt: orNull(o, 'revokedAt'),
  }
}

export const toIpWhitelist = (x: unknown): IpWhitelist => {
  const o = obj(x)
  const ips = strs(o.ips)
  const enabled = bool(o.enabled, true)
  return { ips, enabled, enforced: bool(o.enforced, enabled && ips.length > 0), maxEntries: num(o, 'maxEntries') ?? MAX_IP_ENTRIES, count: num(o, 'count') ?? ips.length, note: orNull(o, 'note') }
}

export const toChannel = (x: unknown): NotificationChannel => {
  const o = obj(x)
  return { notificationUrl: orNull(o, 'notificationUrl'), deliveryUrl: orNull(o, 'deliveryUrl'), signingSecretPrefix: orNull(o, 'signingSecretPrefix'), error: orNull(o, 'error') }
}

export function toDeveloper(raw: unknown): FintechDeveloper {
  const o = obj(raw)
  const docs = child(o, 'docs') ?? {}
  const oauth = child(o, 'oauth') ?? {}
  const notification = toChannel(child(o, 'notification'))
  const callbacks = child(o, 'callbacks') ?? {}
  return {
    merchantId: str(o, 'merchantId') ?? '',
    baseUrl: orNull(o, 'baseUrl'),
    documentationUrl: orNull(o, 'documentationUrl') ?? orNull(docs, 'documentationUrl'),
    openapiUrl: orNull(o, 'openapiUrl') ?? orNull(docs, 'openapiUrl'),
    panels: list(o.panels).filter(isObj).map((p): DeveloperPanel => ({ id: str(p, 'id') ?? '', title: str(p, 'title') ?? '', summary: str(p, 'summary') ?? '' })),
    docs: {
      resources: list(docs.resources).filter(isObj).map((r): DocsResource => ({
        id: str(r, 'id') ?? '', title: str(r, 'title', 'name', 'label') ?? str(r, 'id') ?? '', url: str(r, 'url', 'href') ?? '', description: orNull(r, 'description', 'summary'),
      })).filter((r) => r.url),
    },
    oauth: { clients: list(oauth.clients).map(toClient), tokenPath: str(oauth, 'tokenPath') ?? '/oauth/token', error: orNull(oauth, 'error') },
    callbacks: { deliveryUrl: callbacks.deliveryUrl === undefined ? notification.deliveryUrl : orNull(callbacks, 'deliveryUrl') },
    ipWhitelist: toIpWhitelist(child(o, 'ipWhitelist')),
    notification,
  }
}

/** `GET /oauth/scopes`: strings or `{ scope | name, description }`. */
export const toScope = (x: unknown): OAuthScopeInfo => (typeof x === 'string' ? { scope: x, description: null } : { scope: str(obj(x), 'scope', 'name', 'id') ?? '', description: str(obj(x), 'description', 'summary') ?? null })
