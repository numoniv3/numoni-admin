/*
 * Fintech Developer section (`GET /fintech/developer` and the routes it
 * links to). The spec leaves these responses untyped; the shapes follow the
 * backend's "Fintech Developer section" handover (5 Dec 2026).
 */

/** Panels in the order the backend sends them. `api_keys_oauth` is titled "OAuth2". */
export type DeveloperPanelId = 'api_keys_oauth' | 'callbacks' | 'docs' | 'ip_whitelist' | 'notification_url'

export interface DeveloperPanel {
  id: DeveloperPanelId | (string & {})
  title: string
  summary: string
}

/** `docs.resources[]` — `fintech_oauth_bff` is the primary one. */
export interface DocsResource {
  id: string
  title: string
  url: string
  description: string | null
}

/** `RotateOAuthClientDto.scopes` enum. */
export const OAUTH_SCOPES = ['apps', 'customers', 'rewards.evaluate', 'rewards.campaigns', 'cards', 'marketplace', 'wallet', 'points', 'profile'] as const
export type OAuthScope = (typeof OAUTH_SCOPES)[number]

/** An OAuth client as listed — never the secret. */
export interface OAuthClient {
  reference: string
  client_id: string
  client_secret_prefix: string | null
  scopes: string[]
  status: 'ACTIVE' | 'REVOKED' | 'ROTATED' | (string & {})
  name: string | null
  createdAt: string | null
  rotatedAt: string | null
  revokedAt: string | null
}

/** `POST /oauth/clients/{universalId}/rotate` — `client_secret` appears once. */
export interface IssuedOAuthClient {
  client_id: string
  client_secret: string
  scopes: string[]
  name: string | null
}

export interface RotateOAuthClientDto {
  name?: string
  /** Omit for the full Fintech set. */
  scopes?: OAuthScope[]
}

export interface DeveloperOAuth {
  clients: OAuthClient[]
  tokenPath: string
  /** Set when this block failed to load; show as is. */
  error: string | null
}

export interface DeveloperCallbacks {
  deliveryUrl: string | null
}

export const MAX_IP_ENTRIES = 10

export interface IpWhitelist {
  ips: string[]
  enabled: boolean
  /** `enabled` and at least one IP — machine traffic is IP-gated. */
  enforced: boolean
  maxEntries: number
  count: number
  note: string | null
}

export interface ReplaceIpAllowlistDto {
  ips: string[]
  enabled?: boolean
}

/** Inbound webhook channel — the signing secret is never returned here. */
export interface NotificationChannel {
  notificationUrl: string | null
  deliveryUrl: string | null
  signingSecretPrefix: string | null
  error: string | null
}

/** `POST /fintech/notifications/rotate` — `notification_secret` appears once. */
export interface IssuedNotificationChannel extends NotificationChannel {
  notification_secret: string
}

export interface SetDeliveryUrlDto {
  /** HTTPS in production; `null` clears it. */
  deliveryUrl: string | null
}

export interface FintechDeveloper {
  /** The Fintech the data belongs to — the parent's id for a sub-admin. */
  merchantId: string
  baseUrl: string | null
  documentationUrl: string | null
  openapiUrl: string | null
  panels: DeveloperPanel[]
  docs: { resources: DocsResource[] }
  oauth: DeveloperOAuth
  callbacks: DeveloperCallbacks
  ipWhitelist: IpWhitelist
  notification: NotificationChannel
}

/** One entry of `GET /oauth/scopes`. */
export interface OAuthScopeInfo {
  scope: string
  description: string | null
}

/** `GET /fintech/notifications/{pathToken}` — public check that a URL is live. */
export interface NotificationProbe {
  active: boolean
  status: string | null
}
