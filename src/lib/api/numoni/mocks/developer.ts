import type { FintechDeveloper, OAuthClient } from '../types/developer'

/** What `GET /fintech/developer` answers offline. */
const BASE = 'https://numoni-gateway-ms.fly.dev'

export const oauthClients: OAuthClient[] = [
  {
    reference: 'OAC_01JDEMO0001', client_id: 'nm_cid_demo3f9a12bc', client_secret_prefix: 'nm_cs_8c21',
    scopes: ['customers', 'apps', 'rewards.evaluate', 'rewards.campaigns', 'wallet'], status: 'ACTIVE', name: 'Production API',
    createdAt: '2026-12-01T09:00:00.000Z', rotatedAt: null, revokedAt: null,
  },
]

export const fintechDeveloper: FintechDeveloper = {
  merchantId: 'usr_demo',
  baseUrl: BASE,
  documentationUrl: `${BASE}/docs`,
  openapiUrl: `${BASE}/docs/swagger.json`,
  panels: [
    { id: 'api_keys_oauth', title: 'OAuth2', summary: 'Your servers exchange a client ID and secret for a token, then call the /fintech APIs.' },
    { id: 'callbacks', title: 'Callbacks', summary: 'Optional HTTPS address on your side where nuMoni posts signed acknowledgements.' },
    { id: 'docs', title: 'Docs', summary: 'API reference for the /fintech APIs and the full gateway catalogue.' },
    { id: 'ip_whitelist', title: 'IP whitelisting', summary: 'Only accept machine traffic from these addresses (max 10).' },
    { id: 'notification_url', title: 'Notification URL', summary: 'Your servers post customer, transaction and KYC events here.' },
  ],
  docs: {
    resources: [
      { id: 'fintech_oauth_bff', title: 'Fintech API (OAuth2)', url: 'https://numoni-authentication-ms.fly.dev/docs', description: 'The /fintech/* routes your servers call.' },
      { id: 'gateway_swagger', title: 'Gateway catalogue', url: `${BASE}/docs`, description: 'Every gateway route, including the dashboard ones.' },
    ],
  },
  oauth: { clients: oauthClients, tokenPath: '/oauth/token', error: null },
  callbacks: { deliveryUrl: null },
  ipWhitelist: { ips: [], enabled: true, enforced: false, maxEntries: 10, count: 0, note: null },
  notification: { notificationUrl: `${BASE}/fintech/notifications/nm_nt_demo41x8`, deliveryUrl: null, signingSecretPrefix: 'nm_whsec_9f2k', error: null },
}

export const oauthScopes = [
  { scope: 'apps', description: 'White-label apps' },
  { scope: 'customers', description: 'Consumers and memberships' },
  { scope: 'rewards.evaluate', description: 'Issue points / evaluate campaigns' },
  { scope: 'rewards.campaigns', description: 'Read campaigns' },
  { scope: 'cards', description: 'Reward cards' },
  { scope: 'marketplace', description: 'Marketplace stores and orders' },
  { scope: 'wallet', description: 'Consumer wallets' },
  { scope: 'points', description: 'Points ledger' },
  { scope: 'profile', description: 'Soft profile fields' },
]
