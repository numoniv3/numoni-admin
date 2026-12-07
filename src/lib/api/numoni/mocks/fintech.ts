/*
 * Raw payloads for the Fintech dashboard routes, shaped as the Gateway is
 * expected to send them; `fintech.api.ts` parses them like a live response.
 */

export const customersPayload = {
  items: [
    { universalId: 'USR_CUST_12345', firstName: 'Ada', lastName: 'Okafor', phone: '+2348012345678', email: 'ada@example.com', kycStatus: 'T2', createdAt: '2026-10-04T09:12:00.000Z', memberships: [{ appId: 'APP_01HXYZ', status: 'ACTIVE', joinedAt: '2026-10-04T09:12:00.000Z' }] },
    { universalId: 'USR_CUST_67890', firstName: 'Tunde', lastName: 'Bello', phone: '+2348098765432', kycStatus: 'T1', createdAt: '2026-11-11T14:30:00.000Z', memberships: [{ appId: 'APP_01HXYZ', status: 'SUSPENDED', joinedAt: '2026-11-11T14:30:00.000Z' }] },
    { universalId: 'USR_CUST_24680', firstName: 'Chioma', lastName: 'Eze', phone: '+2347031122334', email: 'chioma@example.com', kycStatus: 'T1', createdAt: '2026-12-01T08:05:00.000Z', memberships: [{ appId: 'APP_01HXYZ', status: 'ACTIVE', joinedAt: '2026-12-01T08:05:00.000Z' }] },
  ],
  total: 3,
  page: 1,
  limit: 20,
}

export const consumerKycPayload = { universalId: 'USR_CUST_12345', kycStatus: 'T2', bvnVerified: true, ninVerified: false, limits: { payin: 200000, payout: 200000 } }

export const consumerWalletPayload = { walletId: 'wal_demo_12345', currency: 'NGN', balance: '12500.00' }

export const walletTransactionsPayload = {
  items: [
    { id: 'txn_demo_1', type: 'credit', amount: 625, reference: 'POR_01JDEMO0001', description: 'Weekend Shopping Surge', balanceAfter: 12500, createdAt: '2026-12-02T10:14:00.000Z' },
    { id: 'txn_demo_2', type: 'debit', amount: 2000, reference: 'QR_01JDEMO0091', description: 'Spend at Charles Store', balanceAfter: 11875, createdAt: '2026-12-01T19:22:00.000Z' },
  ],
}

export const issuancesPayload = {
  items: [
    { reference: 'POR_01JDEMO0001', campaignId: 'cmp_123', campaignName: 'Weekend Shopping Surge', customerUniversalId: 'USR_CUST_12345', transactionRef: 'TXN_20261202_001', rewardType: 'POINTS', points: 625, status: 'DELIVERED', createdAt: '2026-12-02T10:14:00.000Z' },
    { reference: 'POR_01JDEMO0002', campaignId: 'cmp_123', campaignName: 'Weekend Shopping Surge', customerUniversalId: 'USR_CUST_24680', transactionRef: 'TXN_20261203_014', rewardType: 'POINTS', points: 250, status: 'PENDING', createdAt: '2026-12-03T16:40:00.000Z' },
  ],
  total: 2,
  page: 1,
  limit: 20,
}

export const rewardEventsPayload = {
  items: [
    { id: 'evt_demo_1', type: 'reward.issued', issuanceReference: 'POR_01JDEMO0001', campaignId: 'cmp_123', customerUniversalId: 'USR_CUST_12345', points: 625, status: 'DELIVERED', createdAt: '2026-12-02T10:14:01.000Z' },
    { id: 'evt_demo_2', type: 'reward.issued', issuanceReference: 'POR_01JDEMO0002', campaignId: 'cmp_123', customerUniversalId: 'USR_CUST_24680', points: 250, status: 'PENDING', createdAt: '2026-12-03T16:40:02.000Z' },
  ],
  total: 2,
  page: 1,
  limit: 20,
}
