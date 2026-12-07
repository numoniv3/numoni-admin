import { NUMONI_ENDPOINTS } from './endpoints'
import * as fx from './mocks/developer'
import { toChannel, toClient, toDeveloper, toIpWhitelist, toScope } from './developer.parse'
import { list, obj, str } from './parse'
import { apiRead, apiSend } from './request'
import type {
  FintechDeveloper, IpWhitelist, IssuedNotificationChannel, IssuedOAuthClient, NotificationChannel, NotificationProbe, OAuthClient, OAuthScopeInfo,
  ReplaceIpAllowlistDto, RotateOAuthClientDto,
} from './types/developer'

/*
 * Fintech Developer section, called with the dashboard's login token. The
 * dashboard never calls `POST /oauth/token` (the fintech's servers do) nor the
 * disabled `/partner/*` API. After every write, refetch `getDeveloper()`.
 * Offline, writes update the fixture so the refetch shows them.
 */

const E = NUMONI_ENDPOINTS.developer
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])
const orNull = (o: Record<string, unknown>, key: string) => str(o, key) ?? null
/**
 * Everything the Developer screen shows; creates the notification URL on first read.
 * Offline, `selfId` stands in as `merchantId`, so the signed-in demo account is the owner.
 * @endpoint GET /fintech/developer
 */
export function getDeveloper(selfId?: string): Promise<FintechDeveloper> {
  return apiRead(E.developer, toDeveloper, () => ({ ...fx.fintechDeveloper, merchantId: selfId ?? fx.fintechDeveloper.merchantId }))
}

/**
 * The Fintech's OAuth clients (no secret). Self or Platform Admin — 403 for a sub-admin.
 * @endpoint GET /oauth/clients/{universalId}
 */
export function listOAuthClients(universalId: string): Promise<OAuthClient[]> {
  return apiRead(E.oauthClients(universalId), (raw) => list(raw, 'clients').map(toClient), () => fx.fintechDeveloper.oauth.clients)
}

/**
 * Scopes a client may hold (public).
 * @endpoint GET /oauth/scopes
 */
export function listOAuthScopes(): Promise<OAuthScopeInfo[]> {
  return apiRead(E.oauthScopes, (raw) => list(raw, 'scopes').map(toScope).filter((x) => x.scope), () => fx.oauthScopes)
}

/**
 * The IP allowlist on its own (also in `getDeveloper().ipWhitelist`).
 * @endpoint GET /fintech/ip-whitelist
 */
export function getIpWhitelist(): Promise<IpWhitelist> {
  return apiRead(E.ipWhitelist, toIpWhitelist, () => fx.fintechDeveloper.ipWhitelist)
}

/**
 * The notification channel on its own — URL, delivery URL, secret prefix, never the secret.
 * @endpoint GET /fintech/notifications
 */
export function getNotificationChannel(): Promise<NotificationChannel> {
  return apiRead(E.notifications, toChannel, () => fx.fintechDeveloper.notification)
}

/**
 * Public check that an issued notification URL is live (`pathToken` = its last segment).
 * @endpoint GET /fintech/notifications/{pathToken}
 */
export function probeNotificationUrl(pathToken: string): Promise<NotificationProbe> {
  return apiRead(E.notificationProbe(pathToken), (raw) => {
    const o = obj(raw)
    const status = str(o, 'status') ?? null
    return { active: o.active === true || o.ok === true || status === 'ACTIVE', status }
  }, () => ({ active: fx.fintechDeveloper.notification.notificationUrl?.endsWith(pathToken) ?? false, status: 'ACTIVE' }))
}

/**
 * Issues a new client secret (the old one stops). Owner or Platform Admin only —
 * a sub-admin gets 403. `client_secret` is in this response only.
 * @endpoint POST /oauth/clients/{universalId}/rotate
 */
export function rotateOAuthClient(universalId: string, body: RotateOAuthClientDto = {}): Promise<IssuedOAuthClient> {
  return apiSend('POST', E.oauthRotate(universalId), body, (raw) => {
    const o = obj(raw)
    return { client_id: str(o, 'client_id', 'clientId') ?? '', client_secret: str(o, 'client_secret', 'clientSecret') ?? '', scopes: strs(o.scopes), name: orNull(o, 'name') }
  }, () => {
    const secret = `nm_cs_${crypto.randomUUID().replace(/-/g, '')}`
    const client = { ...fx.oauthClients[0], name: body.name ?? fx.oauthClients[0].name, scopes: body.scopes ?? fx.oauthClients[0].scopes, client_secret_prefix: secret.slice(0, 10), rotatedAt: new Date().toISOString() }
    fx.fintechDeveloper.oauth.clients = [client]
    return { ...client, client_secret: secret }
  })
}

const ipsFixture = (ips: string[], enabled = fx.fintechDeveloper.ipWhitelist.enabled) => {
  fx.fintechDeveloper.ipWhitelist = toIpWhitelist({ ips, enabled })
  return fx.fintechDeveloper.ipWhitelist
}

/**
 * Replaces the whole list (max 10). `ips: []` or `enabled: false` = no restriction.
 * @endpoint PUT /fintech/ip-whitelist
 */
export function replaceIpWhitelist(body: ReplaceIpAllowlistDto): Promise<IpWhitelist> {
  return apiSend('PUT', E.ipWhitelist, body, toIpWhitelist, () => ipsFixture(body.ips, body.enabled ?? true))
}

/**
 * Adds one IP or CIDR. 400 when invalid, a duplicate, or past 10.
 * @endpoint POST /fintech/ip-whitelist
 */
export function addIp(ip: string): Promise<IpWhitelist> {
  return apiSend('POST', E.ipWhitelist, { ip }, toIpWhitelist, () => ipsFixture([...fx.fintechDeveloper.ipWhitelist.ips, ip]))
}

/**
 * Removes one IP or CIDR (the slash is URL-encoded). 404 when it isn't listed.
 * @endpoint DELETE /fintech/ip-whitelist/{ip}
 */
export function removeIp(ip: string): Promise<IpWhitelist> {
  return apiSend('DELETE', E.ip(ip), undefined, toIpWhitelist, () => ipsFixture(fx.fintechDeveloper.ipWhitelist.ips.filter((x) => x !== ip)))
}

/**
 * Sets (or with `null` clears) the fintech's HTTPS callback address.
 * @endpoint PUT /fintech/notifications/delivery
 */
export function setDeliveryUrl(deliveryUrl: string | null): Promise<NotificationChannel> {
  return apiSend('PUT', E.delivery, { deliveryUrl }, toChannel, () => {
    fx.fintechDeveloper.callbacks.deliveryUrl = deliveryUrl
    return { ...fx.fintechDeveloper.notification, deliveryUrl }
  })
}

/**
 * New notification URL and signing secret; the old pair stops working.
 * `notification_secret` is in this response only.
 * @endpoint POST /fintech/notifications/rotate
 */
export function rotateNotifications(): Promise<IssuedNotificationChannel> {
  return apiSend('POST', E.notificationsRotate, undefined, (raw) => ({ ...toChannel(raw), notification_secret: str(obj(raw), 'notification_secret', 'notificationSecret', 'secret') ?? '' }), () => {
    const secret = `nm_whsec_${crypto.randomUUID().replace(/-/g, '')}`
    const n = fx.fintechDeveloper.notification
    fx.fintechDeveloper.notification = { ...n, notificationUrl: n.notificationUrl?.replace(/nm_nt_\w+$/, `nm_nt_${secret.slice(9, 17)}`) ?? null, signingSecretPrefix: secret.slice(0, 13) }
    return { ...fx.fintechDeveloper.notification, notification_secret: secret }
  })
}
