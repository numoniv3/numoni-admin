/* Fixtures for Reward MS, built from the spec's examples. */
import type { AllCampaignsViewDataDto, AllEnumsCatalogDto, CampaignBudgetResponseDto, CampaignEvaluationResponseDto, CampaignGuardrailResponseDto, CampaignLedgerResponseDto, CampaignResponseDto, CampaignStatsDto, CouponLookupResponseDto, CouponSweepResultDto, CustomerPointsEarnedResponseDto, CustomerProgressResponseDto, CustomerRewardHistoryResponseDto, DeleteRewardTemplateResultDto, EngagementSweepResultDto, EscrowAuditResultDto, EventFeedResponseDto, FulfilPrizeResponseDto, MerchantBalanceDto, OffersResponseDto, OptInResponseDto, OutstandingPrizesResponseDto, ProgressArchivalResultDto, QueueStatusResponseDto, QueueSweepResultDto, RaffleDrawResultDto, ReplayOutboxResultDto, RewardApiResponseDto, RewardGetCampaignChannelsResult, RewardGetCampaignStatusesResult, RewardGetEventKindsResult, RewardGetFundingSourcesResult, RewardGetGamificationTriggersResult, RewardGetGiftCategoriesResult, RewardGetKycTiersResult, RewardGetPrizeTypesResult, RewardGetRewardDirectionsResult, RewardGetRewardRuleTypesResult, RewardGetWizardStepsResult, RewardListCampaignRewardsResult, RewardListRewardTemplatesResult, RewardResponseDto, RewardReversalResponseDto, RewardTemplateResponseDto, TransactionReconciliationDto, WebhookConfigResponseDto, WebhookDeletedResponseDto, WebhookDeliveriesResponseDto, WebhookDeliveryDto, WebhookEventQueuedResponseDto } from '../types/rewards'

export const allEnumsCatalog: AllEnumsCatalogDto = {
  rewardDirections: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  rewardRuleTypes: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
      applicableFields: [
        'frequencyCount',
        'frequencyWindowDays',
      ],
    },
  ],
  prizeTypes: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  eventKinds: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  gamificationTriggers: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  giftCategories: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  campaignChannels: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  campaignStatuses: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  wizardSteps: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
      stepNumber: 1,
      nextStep: 'AUDIENCE_CHANNELS_SET',
    },
  ],
  fundingSources: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
  kycTiers: [
    {
      value: 'POINTS',
      label: 'Points',
      description: 'Award loyalty points into customer wallet',
    },
  ],
}

export const getRewardDirectionsResult: RewardGetRewardDirectionsResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getRewardRuleTypesResult: RewardGetRewardRuleTypesResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
    applicableFields: [
      'frequencyCount',
      'frequencyWindowDays',
    ],
  },
]

export const getPrizeTypesResult: RewardGetPrizeTypesResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getEventKindsResult: RewardGetEventKindsResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getGamificationTriggersResult: RewardGetGamificationTriggersResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getGiftCategoriesResult: RewardGetGiftCategoriesResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getCampaignChannelsResult: RewardGetCampaignChannelsResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getCampaignStatusesResult: RewardGetCampaignStatusesResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getWizardStepsResult: RewardGetWizardStepsResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
    stepNumber: 1,
    nextStep: 'AUDIENCE_CHANNELS_SET',
  },
]

export const getFundingSourcesResult: RewardGetFundingSourcesResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const getKycTiersResult: RewardGetKycTiersResult = [
  {
    value: 'POINTS',
    label: 'Points',
    description: 'Award loyalty points into customer wallet',
  },
]

export const campaignResponse: CampaignResponseDto = {
  id: 'cmp_123',
  reference: 'CMP_KM4D82_A8B3C4D5',
  merchantId: 'MERCH_001',
  name: 'Weekend Shopping Surge',
  description: 'Special weekend incentives for repeat shoppers',
  channel: 'ALL',
  startDate: '2026-11-01T00:00:00.000Z',
  endDate: '2026-11-30T23:59:59.000Z',
  wizardStep: 'SETUP_DETAILS',
  status: 'DRAFT',
  startedAt: '2026-11-01T00:00:00.000Z',
  pausedAt: null,
  completedAt: null,
  adminApproved: false,
  targetAudience: 'ALL',
  targetGeography: [
    'Lagos',
  ],
  includedSkus: [
    'SKU-COCA-COLA-500ML',
  ],
  excludedSkus: [],
  totalBudget: 100000,
  allocatedBudget: 100000,
  spentBudget: 0,
  dailySpentBudget: 0,
  remainingBudget: 100000,
  dailyBudgetCap: 10000,
  maxRedemptionsQuota: 1000,
  redemptionsCount: 0,
  fundingSource: 'MERCHANT_WALLET',
  escrowLocked: true,
  version: 1,
  rewards: [
    {
      id: 'rwd_123',
      reference: 'RWD_KM4D82_A8B3C4D5',
      campaignId: 'cmp_123',
      name: '3rd Visit Milestone: 500 Points',
      rewardDirection: 'BACKWARD_REWARD',
      ruleType: 'BY_FREQUENCY',
      ruleConfig: {
        frequencyCount: 3,
        frequencyWindowDays: 30,
        valueThreshold: 10000,
        durationDays: 60,
        eventKind: 'BIRTHDAY',
        eventDate: '2026-12-25T00:00:00.000Z',
        gamificationTrigger: 'REVIEW',
        inactivityDays: 45,
        inactivityDaysMin: 7,
        inactivityDaysMax: 14,
        deadTimeDaysOfWeek: [
          'TUESDAY',
          'WEDNESDAY',
        ],
        deadTimeStartHourUtc: 14,
        deadTimeEndHourUtc: 17,
        minSpend: 2000,
      },
      prizeType: 'POINTS',
      prizeValue: 500,
      giftDetails: {
        isPhysical: true,
        name: 'Branded T-Shirt',
        description: 'Size L, 100% cotton',
        deliveryInstructions: 'Collect at store counter with receipt',
      },
      couponDetails: {
        couponCode: 'SAVE20',
        expiryDays: 14,
        discountPercent: 20,
      },
      raffleDetails: {
        ticketCount: 1,
        prizeDescription: 'Win a brand new generator in our end-of-year draw',
      },
      maxRewardPerUser: 5,
      maxRewardPerTxn: 1000,
      status: 'ACTIVE',
      templateId: 'tpl_123',
      templateVersion: 2,
      templateOverrides: {
        prizeValue: 750,
        maxRewardPerUser: 3,
        maxRewardPerTxn: 1000,
        minSpend: 5000,
      },
      createdAt: '2026-10-20T11:00:00.000Z',
      updatedAt: '2026-10-20T11:00:00.000Z',
    },
  ],
  nextStep: 'SET_AUDIENCE_CHANNELS',
  createdAt: '2026-10-20T11:00:00.000Z',
  updatedAt: '2026-10-20T11:00:00.000Z',
  approvalStatus: 'NOT_REQUIRED',
  approvedBudget: null,
  approvalNote: null,
}

export const allCampaignsViewData: AllCampaignsViewDataDto = {
  summary: {
    totalCampaigns: 10,
    activeCampaigns: 4,
    scheduledCampaigns: 2,
    draftCampaigns: 3,
    completedCampaigns: 1,
    totalAllocatedBudget: 500000,
    totalSpentBudget: 120000,
    totalRemainingBudget: 380000,
    totalRedemptionsCount: 450,
  },
  campaigns: [
    {
      id: 'cmp_123',
      reference: 'CMP_KM4D82_A8B3C4D5',
      merchantId: 'MERCH_001',
      name: 'Weekend Shopping Surge',
      description: 'Special weekend incentives for repeat shoppers',
      channel: 'ALL',
      startDate: '2026-11-01T00:00:00.000Z',
      endDate: '2026-11-30T23:59:59.000Z',
      wizardStep: 'SETUP_DETAILS',
      status: 'DRAFT',
      startedAt: '2026-11-01T00:00:00.000Z',
      pausedAt: null,
      completedAt: null,
      adminApproved: false,
      targetAudience: 'ALL',
      targetGeography: [
        'Lagos',
      ],
      includedSkus: [
        'SKU-COCA-COLA-500ML',
      ],
      excludedSkus: [],
      totalBudget: 100000,
      allocatedBudget: 100000,
      spentBudget: 0,
      dailySpentBudget: 0,
      remainingBudget: 100000,
      dailyBudgetCap: 10000,
      maxRedemptionsQuota: 1000,
      redemptionsCount: 0,
      fundingSource: 'MERCHANT_WALLET',
      escrowLocked: true,
      version: 1,
      rewards: [
        {
          id: 'rwd_123',
          reference: 'RWD_KM4D82_A8B3C4D5',
          campaignId: 'cmp_123',
          name: '3rd Visit Milestone: 500 Points',
          rewardDirection: 'BACKWARD_REWARD',
          ruleType: 'BY_FREQUENCY',
          ruleConfig: {
            frequencyCount: 3,
            frequencyWindowDays: 30,
            valueThreshold: 10000,
            durationDays: 60,
            eventKind: 'BIRTHDAY',
            eventDate: '2026-12-25T00:00:00.000Z',
            gamificationTrigger: 'REVIEW',
            inactivityDays: 45,
            inactivityDaysMin: 7,
            inactivityDaysMax: 14,
            deadTimeDaysOfWeek: [
              'TUESDAY',
              'WEDNESDAY',
            ],
            deadTimeStartHourUtc: 14,
            deadTimeEndHourUtc: 17,
            minSpend: 2000,
          },
          prizeType: 'POINTS',
          prizeValue: 500,
          giftDetails: {
            isPhysical: true,
            name: 'Branded T-Shirt',
            description: 'Size L, 100% cotton',
            deliveryInstructions: 'Collect at store counter with receipt',
          },
          couponDetails: {
            couponCode: 'SAVE20',
            expiryDays: 14,
            discountPercent: 20,
          },
          raffleDetails: {
            ticketCount: 1,
            prizeDescription: 'Win a brand new generator in our end-of-year draw',
          },
          maxRewardPerUser: 5,
          maxRewardPerTxn: 1000,
          status: 'ACTIVE',
          templateId: 'tpl_123',
          templateVersion: 2,
          templateOverrides: {
            prizeValue: 750,
            maxRewardPerUser: 3,
            maxRewardPerTxn: 1000,
            minSpend: 5000,
          },
          createdAt: '2026-10-20T11:00:00.000Z',
          updatedAt: '2026-10-20T11:00:00.000Z',
        },
      ],
      nextStep: 'SET_AUDIENCE_CHANNELS',
      createdAt: '2026-10-20T11:00:00.000Z',
      updatedAt: '2026-10-20T11:00:00.000Z',
    },
  ],
  total: 1,
  limit: null,
  offset: 0,
}

export const rewardResponse: RewardResponseDto = {
  id: 'rwd_123',
  reference: 'RWD_KM4D82_A8B3C4D5',
  campaignId: 'cmp_123',
  name: '3rd Visit Milestone: 500 Points',
  rewardDirection: 'BACKWARD_REWARD',
  ruleType: 'BY_FREQUENCY',
  ruleConfig: {
    frequencyCount: 3,
    frequencyWindowDays: 30,
    valueThreshold: 10000,
    durationDays: 60,
    eventKind: 'BIRTHDAY',
    eventDate: '2026-12-25T00:00:00.000Z',
    gamificationTrigger: 'REVIEW',
    inactivityDays: 45,
    inactivityDaysMin: 7,
    inactivityDaysMax: 14,
    deadTimeDaysOfWeek: [
      'TUESDAY',
      'WEDNESDAY',
    ],
    deadTimeStartHourUtc: 14,
    deadTimeEndHourUtc: 17,
    minSpend: 2000,
  },
  prizeType: 'POINTS',
  prizeValue: 500,
  giftDetails: {
    isPhysical: true,
    name: 'Branded T-Shirt',
    description: 'Size L, 100% cotton',
    deliveryInstructions: 'Collect at store counter with receipt',
  },
  couponDetails: {
    couponCode: 'SAVE20',
    expiryDays: 14,
    discountPercent: 20,
  },
  raffleDetails: {
    ticketCount: 1,
    prizeDescription: 'Win a brand new generator in our end-of-year draw',
  },
  maxRewardPerUser: 5,
  maxRewardPerTxn: 1000,
  status: 'ACTIVE',
  templateId: 'tpl_123',
  templateVersion: 2,
  templateOverrides: {
    prizeValue: 750,
    maxRewardPerUser: 3,
    maxRewardPerTxn: 1000,
    minSpend: 5000,
  },
  createdAt: '2026-10-20T11:00:00.000Z',
  updatedAt: '2026-10-20T11:00:00.000Z',
}

export const listCampaignRewardsResult: RewardListCampaignRewardsResult = [
  {
    id: 'rwd_123',
    reference: 'RWD_KM4D82_A8B3C4D5',
    campaignId: 'cmp_123',
    name: '3rd Visit Milestone: 500 Points',
    rewardDirection: 'BACKWARD_REWARD',
    ruleType: 'BY_FREQUENCY',
    ruleConfig: {
      frequencyCount: 3,
      frequencyWindowDays: 30,
      valueThreshold: 10000,
      durationDays: 60,
      eventKind: 'BIRTHDAY',
      eventDate: '2026-12-25T00:00:00.000Z',
      gamificationTrigger: 'REVIEW',
      inactivityDays: 45,
      inactivityDaysMin: 7,
      inactivityDaysMax: 14,
      deadTimeDaysOfWeek: [
        'TUESDAY',
        'WEDNESDAY',
      ],
      deadTimeStartHourUtc: 14,
      deadTimeEndHourUtc: 17,
      minSpend: 2000,
    },
    prizeType: 'POINTS',
    prizeValue: 500,
    giftDetails: {
      isPhysical: true,
      name: 'Branded T-Shirt',
      description: 'Size L, 100% cotton',
      deliveryInstructions: 'Collect at store counter with receipt',
    },
    couponDetails: {
      couponCode: 'SAVE20',
      expiryDays: 14,
      discountPercent: 20,
    },
    raffleDetails: {
      ticketCount: 1,
      prizeDescription: 'Win a brand new generator in our end-of-year draw',
    },
    maxRewardPerUser: 5,
    maxRewardPerTxn: 1000,
    status: 'ACTIVE',
    templateId: 'tpl_123',
    templateVersion: 2,
    templateOverrides: {
      prizeValue: 750,
      maxRewardPerUser: 3,
      maxRewardPerTxn: 1000,
      minSpend: 5000,
    },
    createdAt: '2026-10-20T11:00:00.000Z',
    updatedAt: '2026-10-20T11:00:00.000Z',
  },
]

export const rewardApiResponse: RewardApiResponseDto = {
  success: true,
  message: 'Operation completed successfully',
  timestamp: '2026-10-20T09:00:00.000Z',
}

export const campaignBudgetResponse: CampaignBudgetResponseDto = {
  campaignReference: 'CMP_KM4D82_A8B3C4D5',
  totalBudget: 100000,
  allocatedBudget: 100000,
  spentBudget: 0,
  remainingBudget: 100000,
  escrowLocked: true,
  escrowEntryReference: 'ESC_KM4D82_E7F8A1B2',
  nextStep: 'START_CAMPAIGN',
}

export const rewardTemplateResponse: RewardTemplateResponseDto = {
  id: 'tpl_123',
  reference: 'RWT_MI8K2Q_4F1A9C2B',
  merchantId: 'USR_MERCHANT_123',
  name: 'Spend ₦25k, earn 1,000 points',
  rewardDirection: 'BACKWARD_REWARD',
  ruleType: 'BY_VALUE',
  ruleConfig: {
    frequencyCount: 3,
    frequencyWindowDays: 30,
    valueThreshold: 10000,
    durationDays: 60,
    eventKind: 'BIRTHDAY',
    eventDate: '2026-12-25T00:00:00.000Z',
    gamificationTrigger: 'REVIEW',
    inactivityDays: 45,
    inactivityDaysMin: 7,
    inactivityDaysMax: 14,
    deadTimeDaysOfWeek: [
      'TUESDAY',
      'WEDNESDAY',
    ],
    deadTimeStartHourUtc: 14,
    deadTimeEndHourUtc: 17,
    minSpend: 2000,
  },
  prizeType: 'POINTS',
  prizeValue: 1000,
  giftDetails: {
    isPhysical: true,
    name: 'Branded T-Shirt',
    description: 'Size L, 100% cotton',
    deliveryInstructions: 'Collect at store counter with receipt',
  },
  couponDetails: {
    couponCode: 'SAVE20',
    expiryDays: 14,
    discountPercent: 20,
  },
  raffleDetails: {
    ticketCount: 1,
    prizeDescription: 'Win a brand new generator in our end-of-year draw',
  },
  maxRewardPerUser: 1,
  maxRewardPerTxn: 1000,
  version: 1,
  status: 'ACTIVE',
  linkedRewardCount: 2,
  createdAt: '2026-11-20T09:00:00.000Z',
  updatedAt: '2026-11-20T09:00:00.000Z',
}

export const listRewardTemplatesResult: RewardListRewardTemplatesResult = [
  {
    id: 'tpl_123',
    reference: 'RWT_MI8K2Q_4F1A9C2B',
    merchantId: 'USR_MERCHANT_123',
    name: 'Spend ₦25k, earn 1,000 points',
    rewardDirection: 'BACKWARD_REWARD',
    ruleType: 'BY_VALUE',
    ruleConfig: {
      frequencyCount: 3,
      frequencyWindowDays: 30,
      valueThreshold: 10000,
      durationDays: 60,
      eventKind: 'BIRTHDAY',
      eventDate: '2026-12-25T00:00:00.000Z',
      gamificationTrigger: 'REVIEW',
      inactivityDays: 45,
      inactivityDaysMin: 7,
      inactivityDaysMax: 14,
      deadTimeDaysOfWeek: [
        'TUESDAY',
        'WEDNESDAY',
      ],
      deadTimeStartHourUtc: 14,
      deadTimeEndHourUtc: 17,
      minSpend: 2000,
    },
    prizeType: 'POINTS',
    prizeValue: 1000,
    giftDetails: {
      isPhysical: true,
      name: 'Branded T-Shirt',
      description: 'Size L, 100% cotton',
      deliveryInstructions: 'Collect at store counter with receipt',
    },
    couponDetails: {
      couponCode: 'SAVE20',
      expiryDays: 14,
      discountPercent: 20,
    },
    raffleDetails: {
      ticketCount: 1,
      prizeDescription: 'Win a brand new generator in our end-of-year draw',
    },
    maxRewardPerUser: 1,
    maxRewardPerTxn: 1000,
    version: 1,
    status: 'ACTIVE',
    linkedRewardCount: 2,
    createdAt: '2026-11-20T09:00:00.000Z',
    updatedAt: '2026-11-20T09:00:00.000Z',
  },
]

export const deleteRewardTemplateResult: DeleteRewardTemplateResultDto = {
  outcome: 'ARCHIVED',
  template: {
    id: 'tpl_123',
    reference: 'RWT_MI8K2Q_4F1A9C2B',
    merchantId: 'USR_MERCHANT_123',
    name: 'Spend ₦25k, earn 1,000 points',
    rewardDirection: 'BACKWARD_REWARD',
    ruleType: 'BY_VALUE',
    ruleConfig: {
      frequencyCount: 3,
      frequencyWindowDays: 30,
      valueThreshold: 10000,
      durationDays: 60,
      eventKind: 'BIRTHDAY',
      eventDate: '2026-12-25T00:00:00.000Z',
      gamificationTrigger: 'REVIEW',
      inactivityDays: 45,
      inactivityDaysMin: 7,
      inactivityDaysMax: 14,
      deadTimeDaysOfWeek: [
        'TUESDAY',
        'WEDNESDAY',
      ],
      deadTimeStartHourUtc: 14,
      deadTimeEndHourUtc: 17,
      minSpend: 2000,
    },
    prizeType: 'POINTS',
    prizeValue: 1000,
    giftDetails: {
      isPhysical: true,
      name: 'Branded T-Shirt',
      description: 'Size L, 100% cotton',
      deliveryInstructions: 'Collect at store counter with receipt',
    },
    couponDetails: {
      couponCode: 'SAVE20',
      expiryDays: 14,
      discountPercent: 20,
    },
    raffleDetails: {
      ticketCount: 1,
      prizeDescription: 'Win a brand new generator in our end-of-year draw',
    },
    maxRewardPerUser: 1,
    maxRewardPerTxn: 1000,
    version: 1,
    status: 'ACTIVE',
    linkedRewardCount: 2,
    createdAt: '2026-11-20T09:00:00.000Z',
    updatedAt: '2026-11-20T09:00:00.000Z',
  },
}

export const campaignEvaluationResponse: CampaignEvaluationResponseDto = {
  transactionRef: 'TXN_20261020_001',
  customerUniversalId: 'USR_CUST_12345',
  merchantId: 'MERCH_001',
  totalPointsAwarded: 500,
  results: [
    {
      campaignId: 'cmp_123',
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      campaignName: 'Weekend Shopping Surge',
      rewardId: 'rwd_456',
      rewardReference: 'RWD_KM4D82_E7F8A1B2',
      rewardName: '3rd Visit Milestone: 500 Points',
      rewardDirection: 'BACKWARD_REWARD',
      ruleType: 'BY_FREQUENCY',
      prizeType: 'POINTS',
      rewardPoints: 500,
      budgetDeducted: 500,
      issuedCouponCode: 'SAVE20',
      couponExpiresAt: '2026-11-20T00:00:00.000Z',
      giftDescription: 'Branded T-Shirt',
      raffleTickets: 1,
      issuanceReference: 'POR_KM4D82_12345678',
      status: 'MINTED',
    },
  ],
  evaluatedAt: '2026-10-20T11:00:00.000Z',
}

export const rewardReversalResponse: RewardReversalResponseDto = {
  issuanceReference: 'POR_KM4D82_12345678',
  transactionRef: 'TXN_20261020_001',
  campaignReference: 'CMP_KM4D82_A8B3C4D5',
  pointsReversed: 500,
  budgetRestored: 500,
  status: 'REVERSED',
  reversedAt: '2026-10-20T11:15:00.000Z',
}

export const campaignLedgerResponse: CampaignLedgerResponseDto = {
  campaignReference: 'CMP_KM4D82_A8B3C4D5',
  totalBudget: 100000,
  spentBudget: 500,
  remainingBudget: 99500,
  ledger: [
    {
      reference: 'ESC_KM4D82_12345678',
      entryType: 'DRAWDOWN',
      amount: 500,
      balanceBefore: 100000,
      balanceAfter: 99500,
      relatedIssuanceRef: 'POR_KM4D82_12345678',
      actorUniversalId: 'USR_MERCH_001',
      note: 'Drawdown for reward issuance',
      createdAt: '2026-10-20T11:00:00.000Z',
    },
  ],
}

export const campaignGuardrailResponse: CampaignGuardrailResponseDto = {
  key: 'GLOBAL',
  maxCampaignBudgetCap: 5000000,
  maxRewardPercentCap: 100,
  globalDailyPointQuota: 10000000,
  requireApprovalAboveBudget: 1000000,
  updatedByUniversalId: 'USR_ADMIN_001',
  updatedAt: '2026-10-20T09:00:00.000Z',
}

export const queueStatusResponse: QueueStatusResponseDto = {
  mode: 'bullmq-redis',
  isRedisConnected: true,
  campaignLifecycle: {
    waiting: 0,
    active: 0,
    delayed: 0,
    completed: 0,
    failed: 0,
  },
  rewardEvents: {
    waiting: 0,
    active: 0,
    delayed: 0,
    completed: 0,
    failed: 0,
  },
  campaignTimeTriggers: {
    waiting: 0,
    active: 0,
    delayed: 0,
    completed: 0,
    failed: 0,
  },
  outbox: {
    pending: 0,
    held: 12,
    delivered: 340,
    failed: 0,
  },
  delivery: {
    CARD: true,
    POINTS: false,
    NOTIFICATIONS: false,
    BUDGET: true,
    WEBHOOK: true,
  },
}

export const queueSweepResult: QueueSweepResultDto = {
  campaignsActivated: 2,
  campaignsCompleted: 1,
  escrowReleasedAmount: 5000,
  sweptAt: '2026-10-20T09:00:00.000Z',
}

export const couponSweepResult: CouponSweepResultDto = {
  couponsExpired: 3,
  warningsDispatched: 12,
  sweptAt: '2026-10-20T09:00:00.000Z',
}

export const engagementSweepResult: EngagementSweepResultDto = {
  dormantCount: 15,
  eventCount: 4,
  sweptAt: '2026-10-20T09:00:00.000Z',
}

export const escrowAuditResult: EscrowAuditResultDto = {
  campaignsAudited: 25,
  discrepanciesFound: 0,
  sweptAt: '2026-10-20T09:00:00.000Z',
}

export const progressArchivalResult: ProgressArchivalResultDto = {
  recordsArchived: 140,
  sweptAt: '2026-10-20T09:00:00.000Z',
}

export const replayOutboxResult: ReplayOutboxResultDto = {
  mode: 'bullmq-redis',
  requeued: 40,
  delivered: 0,
  failed: 0,
  held: 12,
}

export const raffleDrawResult: RaffleDrawResultDto = {
  winnerTicket: 'POR_RAFFLE_WIN_001',
  customerUniversalId: 'USR_CUST_123',
  totalTickets: 245,
  drawnAt: '2026-10-20T09:00:00.000Z',
}

export const optInResponse: OptInResponseDto = {
  reference: 'OPT_M123_4A5B6C7D',
  universalId: 'USR_CALLER_123',
  serviceName: 'reward-ms',
  isNew: true,
  optedInAt: '2026-10-20T09:00:00.000Z',
}

// ── December 2026 routes (fixtures from the spec's examples) ──

export const campaignStats: CampaignStatsDto = {
  campaignReference: 'CMP_KM4D82_A8B3C4D5',
  name: 'December cashback',
  status: 'DRAFT',
  purchasesEvaluated: 120,
  rewardsIssued: 40,
  rewardsReversed: 2,
  uniqueCustomers: 35,
  pointsIssued: 20000,
  pointsReversed: 1000,
  netPoints: 19000,
  budgetTotal: 100000,
  budgetSpent: 19000,
  budgetRemaining: 81000,
  prizesOutstanding: {
    COUPON: 3,
    GIFT: 1,
    RAFFLE_DRAW: 0,
  },
}

export const merchantBalance: MerchantBalanceDto = {
  merchantId: 'USR_FINTECH_001',
  freePoints: '75000.000000',
  lockedPoints: '25000.000000',
  campaigns: [
    {
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      name: 'December cashback',
      status: 'DRAFT',
      lockedPoints: '25000.000000',
    },
  ],
  asOf: '2026-12-04T10:00:00.000Z',
}

export const couponLookupResponse: CouponLookupResponseDto = {
  code: 'SAVE20-7K3Q-9XWD',
  valid: true,
  state: 'VALID',
  issuanceReference: 'POR_KM4D82_12345678',
  customerUniversalId: 'USR_CUST_12345',
  campaignReference: 'CMP_KM4D82_A8B3C4D5',
  discountPercent: 20,
  expiresAt: '2026-12-17T10:00:00.000Z',
  issuedAt: '2026-12-03T10:00:00.000Z',
  redeemedAt: null,
  sharedCode: false,
}

export const outstandingPrizesResponse: OutstandingPrizesResponseDto = {
  merchantId: 'USR_FINTECH_001',
  total: 4,
  limit: 20,
  offset: 0,
  items: [
    {
      issuanceReference: 'POR_KM4D82_12345678',
      customerUniversalId: 'USR_CUST_12345',
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      prizeType: 'POINTS',
      couponCode: 'SAVE20-7K3Q-9XWD',
      couponExpiresAt: '2026-12-17T10:00:00.000Z',
      couponDiscountPercent: 20,
      gift: {
        name: 'Branded T-shirt',
        description: 'Cotton, any size',
        isPhysical: true,
        deliveryInstructions: 'Collect at any branch with your phone number',
      },
      rafflePrizeDescription: 'A new phone',
      issuedAt: '2026-12-03T10:00:00.000Z',
    },
  ],
}

export const fulfilPrizeResponse: FulfilPrizeResponseDto = {
  issuanceReference: 'POR_KM4D82_12345678',
  prizeType: 'POINTS',
  status: 'MINTED',
  deliveryState: 'FULFILLED',
  fulfilledAt: '2026-12-03T10:00:00.000Z',
  fulfilledBy: 'USR_FINTECH_001',
  fulfilledByKeyRef: 'KEY_LQ2…',
  note: 'Delivered to Lekki branch',
  alreadyFulfilled: false,
}

export const transactionReconciliation: TransactionReconciliationDto = {
  merchantId: 'USR_FINTECH_001',
  transactionRef: 'TXN_20261020_001',
  received: true,
  customerUniversalId: 'USR_CUST_12345',
  transactionAmount: 12500,
  firstEvaluatedAt: '2026-12-03T10:00:00.000Z',
  lastEvaluatedAt: '2026-12-03T10:00:00.000Z',
  evaluationCount: 1,
  campaignsEvaluated: [
    'CMP_KM4D82_A8B3C4D5',
  ],
  rewarded: true,
  netPoints: 500,
  issuances: [
    {
      issuanceReference: 'POR_KM4D82_12345678',
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      campaignName: 'December cashback',
      rewardReference: 'RWD_KM4D82_E7F8A1B2',
      rewardName: '500 points per purchase',
      ruleType: 'FIRST_TIME_CUSTOMERS',
      prizeType: 'POINTS',
      points: 500,
      status: 'MINTED',
      issuedAt: '2026-12-03T10:00:00.000Z',
      reversal: {
        reversedAt: '2026-12-04T09:00:00.000Z',
        reason: 'Order refunded',
        pointsRecovered: 500,
        shortfallPoints: 0,
      },
      couponCode: 'SAVE20-7K3Q-9XWD',
      couponExpiresAt: '2026-12-17T10:00:00.000Z',
      couponDiscountPercent: 20,
      gift: {
        name: 'Branded T-shirt',
        description: 'Cotton, any size',
        isPhysical: true,
        deliveryInstructions: 'Collect at any branch with your phone number',
      },
      raffleTickets: null,
      rafflePrizeDescription: null,
      raffleWinner: false,
      deliveryState: 'AUTOMATIC',
      fulfilledAt: null,
    },
  ],
}

export const eventFeedResponse: EventFeedResponseDto = {
  merchantId: 'USR_FINTECH_001',
  events: [
    {
      id: 'OBX_LQ2…',
      type: 'reward.issued',
      createdAt: '2026-12-03T10:00:00.000Z',
      merchantId: 'USR_FINTECH_001',
      data: {
        issuanceReference: 'POR_…',
        points: 500,
      },
    },
  ],
  hasMore: false,
  nextAfter: 'OBX_LQ2…',
}

export const offersResponse: OffersResponseDto = {
  merchantId: 'USR_FINTECH_001',
  offers: [
    {
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      name: 'December cashback',
      description: 'Earn points on every purchase',
      channel: 'IN_STORE',
      startDate: '2026-12-01T00:00:00.000Z',
      endDate: '2026-12-31T23:59:59.000Z',
      rewards: [
        {
          rewardReference: 'RWD_KM4D82_E7F8A1B2',
          name: '5th purchase: 500 points',
          ruleType: 'FIRST_TIME_CUSTOMERS',
          rewardDirection: 'FORWARD_REWARD',
          rule: {
            frequencyCount: 5,
            frequencyWindowDays: 30,
            valueThreshold: 25000,
            durationDays: 90,
            minSpend: 2000,
            eventKind: 'BIRTHDAY',
            gamificationTrigger: 'REVIEW',
            inactivityDays: 30,
            deadTimeDaysOfWeek: [
              'MONDAY',
            ],
            deadTimeStartHourUtc: 10,
            deadTimeEndHourUtc: 14,
          },
          prize: {
            type: 'POINTS',
            points: 500,
            percentOfPurchase: 5,
            maxPointsPerPurchase: 1000,
            giftName: 'Branded T-shirt',
            giftDescription: 'Cotton, any size',
            giftIsPhysical: false,
            couponDiscountPercent: 20,
            couponExpiryDays: 14,
            raffleTicketsPerEntry: 1,
            rafflePrizeDescription: 'A new phone',
          },
          maxPerCustomer: 3,
        },
      ],
    },
  ],
}

export const customerPointsEarnedResponse: CustomerPointsEarnedResponseDto = {
  merchantId: 'USR_FINTECH_001',
  customerUniversalId: 'USR_CUST_12345',
  pointsIssued: 2500,
  pointsReversed: 500,
  netPoints: 2000,
  rewardsCount: 6,
  reversedCount: 1,
  lastEarnedAt: '2026-12-03T10:00:00.000Z',
}

export const customerProgressResponse: CustomerProgressResponseDto = {
  merchantId: 'USR_FINTECH_001',
  customerUniversalId: 'USR_CUST_12345',
  campaigns: [
    {
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      campaignName: 'December cashback',
      endDate: '2026-12-31T23:59:59.000Z',
      purchaseCount: 3,
      cumulativeSpend: 12000,
      lastPurchaseAt: '2026-12-02T10:00:00.000Z',
      rewards: [
        {
          rewardReference: 'RWD_KM4D82_E7F8A1B2',
          name: '5th purchase: 500 points',
          ruleType: 'FIRST_TIME_CUSTOMERS',
          prizeType: 'POINTS',
          unit: 'PURCHASES',
          current: 3,
          target: 5,
          windowEndsAt: '2026-12-31T00:00:00.000Z',
          timesEarned: 1,
          maxPerCustomer: 3,
          completed: false,
        },
      ],
    },
  ],
}

export const customerRewardHistoryResponse: CustomerRewardHistoryResponseDto = {
  merchantId: 'USR_FINTECH_001',
  customerUniversalId: 'USR_CUST_12345',
  total: 42,
  limit: 20,
  offset: 0,
  items: [
    {
      issuanceReference: 'POR_KM4D82_12345678',
      transactionRef: 'TXN_20261020_001',
      campaignReference: 'CMP_KM4D82_A8B3C4D5',
      campaignName: 'December cashback',
      rewardReference: 'RWD_KM4D82_E7F8A1B2',
      rewardName: '5th purchase: 500 points',
      ruleType: 'FIRST_TIME_CUSTOMERS',
      prizeType: 'POINTS',
      points: 500,
      transactionAmount: 12500,
      status: 'MINTED',
      couponCode: 'NMC-7K3Q-9XWD',
      couponExpiresAt: '2026-12-17T10:00:00.000Z',
      giftDescription: 'Branded T-shirt',
      raffleTickets: 1,
      raffleWinner: false,
      delivery: {
        state: 'PENDING',
        fulfilledAt: '2026-12-03T10:00:00.000Z',
        fulfilledBy: 'USR_FINTECH_001',
      },
      issuedAt: '2026-12-03T10:00:00.000Z',
      reversedAt: null,
    },
  ],
}

export const webhookConfigResponse: WebhookConfigResponseDto = {
  configured: true,
  merchantId: 'USR_FINTECH_001',
  url: 'https://api.example-fintech.com/numoni/webhooks',
  enabled: true,
  secretHint: 'whsec_ab12…',
  previousSecretExpiresAt: '2026-12-04T10:00:00.000Z',
  secretRotatedAt: '2026-12-03T10:00:00.000Z',
  eventTypes: [
    'reward.issued',
    'reward.reversed',
    'prize.won',
    'prize.fulfilled',
    'budget.low',
    'campaign.approved',
    'campaign.rejected',
    'campaign.completed',
    'customer.unlinked',
    'webhook.test',
  ],
  allEventTypes: true,
  callbackDomains: [
    'api.example-fintech.com',
  ],
  availableEventTypes: [
    'reward.issued',
    'reward.reversed',
    'prize.won',
    'prize.fulfilled',
    'budget.low',
    'campaign.approved',
    'campaign.rejected',
    'campaign.completed',
    'customer.unlinked',
    'webhook.test',
  ],
  createdAt: '2026-12-03T10:00:00.000Z',
  updatedAt: '2026-12-03T10:00:00.000Z',
}

export const webhookDeletedResponse: WebhookDeletedResponseDto = {
  merchantId: 'USR_FINTECH_001',
  deleted: true,
}

export const webhookEventQueuedResponse: WebhookEventQueuedResponseDto = {
  eventId: 'OBX_LQ2…',
  queued: true,
}

export const webhookDeliveriesResponse: WebhookDeliveriesResponseDto = {
  merchantId: 'USR_FINTECH_001',
  total: 57,
  limit: 20,
  offset: 0,
  items: [
    {
      eventId: 'OBX_LQ2…',
      type: 'reward.issued',
      status: 'PENDING',
      attempts: 1,
      lastResponseStatus: 200,
      lastError: null,
      lastAttemptAt: '2026-12-03T10:00:01.000Z',
      deliveredAt: '2026-12-03T10:00:01.000Z',
      targetUrl: 'https://api.example-fintech.com/numoni/webhooks',
      callbackUrl: null,
      createdAt: '2026-12-03T10:00:00.000Z',
      payload: {},
    },
  ],
}

export const webhookDelivery: WebhookDeliveryDto = {
  eventId: 'OBX_LQ2…',
  type: 'reward.issued',
  status: 'PENDING',
  attempts: 1,
  lastResponseStatus: 200,
  lastError: null,
  lastAttemptAt: '2026-12-03T10:00:01.000Z',
  deliveredAt: '2026-12-03T10:00:01.000Z',
  targetUrl: 'https://api.example-fintech.com/numoni/webhooks',
  callbackUrl: null,
  createdAt: '2026-12-03T10:00:00.000Z',
  payload: {},
}

/** A campaign whose budget is above the guardrail and waits for a Platform Admin. */
export const pendingApprovalCampaign: CampaignResponseDto = {
  ...campaignResponse,
  id: 'cmp_456',
  reference: 'CMP_KM4D82_PENDING1',
  name: 'Christmas Mega Cashback',
  status: 'PENDING_APPROVAL',
  wizardStep: 'BUDGET_SET',
  totalBudget: 2500000,
  allocatedBudget: 2500000,
  remainingBudget: 2500000,
  approvalStatus: 'PENDING',
  approvedBudget: null,
  approvalNote: null,
  nextStep: 'AWAITING_ADMIN_APPROVAL',
}
