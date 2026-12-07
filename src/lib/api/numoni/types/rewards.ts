/*
 * Reward MS shapes, proxied by the Gateway (`specs/numoni.json`).
 * Generated from the spec's schemas — regenerate rather than hand-edit shapes.
 */

/** Response payload of `GET /rewards/enums/reward-directions`. */
export type RewardGetRewardDirectionsResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/reward-rule-types`. */
export type RewardGetRewardRuleTypesResult = RewardRuleTypeOptionDto[]

/** Response payload of `GET /rewards/enums/prize-types`. */
export type RewardGetPrizeTypesResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/event-kinds`. */
export type RewardGetEventKindsResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/gamification-triggers`. */
export type RewardGetGamificationTriggersResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/gift-categories`. */
export type RewardGetGiftCategoriesResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/campaign-channels`. */
export type RewardGetCampaignChannelsResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/campaign-statuses`. */
export type RewardGetCampaignStatusesResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/wizard-steps`. */
export type RewardGetWizardStepsResult = WizardStepOptionDto[]

/** Response payload of `GET /rewards/enums/funding-sources`. */
export type RewardGetFundingSourcesResult = EnumOptionDto[]

/** Response payload of `GET /rewards/enums/kyc-tiers`. */
export type RewardGetKycTiersResult = EnumOptionDto[]

/** Request body of `POST /rewards/campaigns`. */
export type RewardCreateCampaignBody = SetupCampaignDto

/** Query parameters of `GET /rewards/campaigns`. */
export interface RewardListCampaignsParams {
  /** Filter by merchant ID (Admin only) */
  merchantId?: string
  status?: "DRAFT" | "SCHEDULED" | "ACTIVE" | "PAUSED" | "PENDING_APPROVAL" | "COMPLETED" | "CANCELLED"
  wizardStep?: "SETUP_DETAILS" | "AUDIENCE_CHANNELS_SET" | "REWARDS_CONFIGURED" | "BUDGET_SET" | "STARTED"
  /** Search by campaign name or reference */
  search?: string
  /** Page size (1–100). Omit to get every matching campaign. */
  limit?: number
  /** Campaigns to skip (newest first) */
  offset?: number
}

/** Request body of `PATCH /rewards/campaigns/{campaignId}`. */
export type RewardUpdateCampaignBody = UpdateCampaignDto

/** Request body of `POST /rewards/admin/campaigns/{campaignId}/approve-budget`. */
export type RewardApproveBudgetBody = ApproveBudgetDto

/** Request body of `POST /rewards/admin/campaigns/{campaignId}/reject-budget`. */
export type RewardRejectBudgetBody = RejectBudgetDto

/** Request body of `POST /rewards/issuances/{reference}/fulfil`. */
export type RewardFulfilPrizeBody = FulfilPrizeDto

/** Request body of `PUT /rewards/webhook`. */
export type RewardSetWebhookBody = SetWebhookDto

/** Request body of `PATCH /rewards/webhook`. */
export type RewardUpdateWebhookBody = UpdateWebhookDto

/** Query of `GET /rewards/issuances/outstanding`. */
export interface RewardListOutstandingPrizesParams {
  /** Admin only: whose data to read */
  merchantId?: string
  prizeType?: "COUPON" | "GIFT" | "RAFFLE_DRAW"
  limit?: number
  offset?: number
}

/** Query of `GET /rewards/events`. */
export interface RewardListEventsParams {
  /** Admin only: whose data to read */
  merchantId?: string
  /** Return events created after this event id (omit for the oldest of the last 30 days) */
  after?: string
  /** 1–100 */
  limit?: number
}

/** Query of `GET /rewards/merchant-customers/{customerUniversalId}/rewards`. */
export interface RewardListCustomerRewardsParams {
  /** Admin only: whose data to read */
  merchantId?: string
  /** Page size (1–100) */
  limit?: number
  offset?: number
  status?: "MINTED" | "REVERSED" | "EXPIRED"
  prizeType?: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
}

/** Query of `GET /rewards/webhook/deliveries`. */
export interface RewardListWebhookDeliveriesParams {
  /** Admin only: whose data to read */
  merchantId?: string
  status?: "PENDING" | "HELD" | "DELIVERED" | "FAILED" | "RECORDED"
  type?: string
  limit?: number
  offset?: number
}

/** Request body of `PATCH /rewards/campaigns/{campaignId}/audience-channels`. */
export type RewardSetCampaignAudienceBody = SetAudienceChannelsDto

/** Request body of `POST /rewards/campaigns/{campaignId}/rewards`. */
export type RewardAddCampaignRewardBody = CreateRewardDto

/** Request body of `PUT /rewards/campaigns/{campaignId}/rewards`. */
export type RewardSetCampaignRewardsBody = BulkSetRewardsDto

/** Response payload of `GET /rewards/campaigns/{campaignId}/rewards`. */
export type RewardListCampaignRewardsResult = RewardResponseDto[]

/** Request body of `POST /rewards/campaigns/{campaignId}/rewards/from-template`. */
export type RewardLinkRewardTemplateBody = LinkRewardTemplateDto

/** Request body of `POST /rewards/campaigns/{campaignId}/rewards/{rewardId}/sync-template`. */
export type RewardSyncRewardTemplateBody = SyncRewardTemplateDto

/** Request body of `PATCH /rewards/campaigns/{campaignId}/budget`. */
export type RewardSetCampaignBudgetBody = SetCampaignBudgetDto

/** Request body of `POST /rewards/reward-templates`. */
export type RewardCreateRewardTemplateBody = CreateRewardTemplateDto

/** Query parameters of `GET /rewards/reward-templates`. */
export interface RewardListRewardTemplatesParams {
  /** Defaults to ACTIVE. Pass ARCHIVED to see retired templates. */
  status?: "ACTIVE" | "ARCHIVED"
  ruleType?: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
}

/** Response payload of `GET /rewards/reward-templates`. */
export type RewardListRewardTemplatesResult = RewardTemplateResponseDto[]

/** Request body of `POST /rewards/campaigns/evaluate`. */
export type RewardEvaluateCampaignsBody = EvaluateCampaignsDto

/** Request body of `POST /rewards/campaigns/evaluations/{reference}/reverse`. */
export type RewardReverseEvaluationBody = ReverseEvaluationDto

/** Request body of `PUT /rewards/admin/guardrails`. */
export type RewardUpdateGuardrailsBody = UpdateGuardrailDto

/** Request body of `PATCH /rewards/admin/campaigns/{campaignId}/override`. */
export type RewardOverrideCampaignBody = AdminCampaignOverrideDto

/** Request body of `POST /rewards/admin/queues/replay-outbox`. */
export type RewardReplayOutboxBody = ReplayOutboxDto

/** Request body of `POST /rewards/opt-in`. */
export type RewardOptInBody = RewardOptInDto

export interface AllEnumsCatalogDto {
  rewardDirections: EnumOptionDto[]
  rewardRuleTypes: RewardRuleTypeOptionDto[]
  prizeTypes: EnumOptionDto[]
  eventKinds: EnumOptionDto[]
  gamificationTriggers: EnumOptionDto[]
  giftCategories: EnumOptionDto[]
  campaignChannels: EnumOptionDto[]
  campaignStatuses: EnumOptionDto[]
  wizardSteps: WizardStepOptionDto[]
  fundingSources: EnumOptionDto[]
  kycTiers: EnumOptionDto[]
}

export interface EnumOptionDto {
  /** Constant enum value */
  value: string | null
  /** Human-friendly label */
  label: string
  /** Domain explanation */
  description: string
}

export interface RewardRuleTypeOptionDto {
  /** Constant enum value */
  value: string | null
  /** Human-friendly label */
  label: string
  /** Domain explanation */
  description: string
  /** Applicable rule parameter fields for this archetype */
  applicableFields: string[]
}

export interface WizardStepOptionDto {
  /** Constant enum value */
  value: string | null
  /** Human-friendly label */
  label: string
  /** Domain explanation */
  description: string
  /** Step progression sequence (1 to 5) */
  stepNumber: number
  /** Next step in campaign wizard */
  nextStep: "SETUP_DETAILS" | "AUDIENCE_CHANNELS_SET" | "REWARDS_CONFIGURED" | "BUDGET_SET" | "STARTED" | null
}

export interface SetupCampaignDto {
  /** Campaign name */
  name: string
  /** Detailed campaign description */
  description?: string
  channel?: "IN_STORE" | "ONLINE" | "ALL"
  /** Campaign start time (ISO 8601) */
  startDate?: string
  /** Campaign end time (ISO 8601) */
  endDate?: string
}

export interface CampaignResponseDto {
  id: string
  reference: string
  merchantId: string
  name: string
  description?: string | null
  channel: "IN_STORE" | "ONLINE" | "ALL"
  startDate?: string | null
  endDate?: string | null
  wizardStep: "SETUP_DETAILS" | "AUDIENCE_CHANNELS_SET" | "REWARDS_CONFIGURED" | "BUDGET_SET" | "STARTED"
  status: "DRAFT" | "SCHEDULED" | "ACTIVE" | "PAUSED" | "PENDING_APPROVAL" | "COMPLETED" | "CANCELLED"
  startedAt?: string | null
  pausedAt?: string | null
  completedAt?: string | null
  adminApproved: boolean
  approvalStatus?: "NOT_REQUIRED" | "PENDING" | "APPROVED" | "REJECTED"
  /** Largest budget the campaign may run with without a new approval */
  approvedBudget?: number | null
  /** Admin's note on the last approval or rejection */
  approvalNote?: string | null
  targetAudience?: string | null
  targetGeography: string[]
  includedSkus: string[]
  excludedSkus: string[]
  totalBudget: number
  allocatedBudget: number
  spentBudget: number
  dailySpentBudget: number
  remainingBudget: number
  dailyBudgetCap?: number | null
  maxRedemptionsQuota?: number | null
  redemptionsCount: number
  fundingSource: "MERCHANT_WALLET" | "BRAND_POOL" | "NUMONI_MARKETING_BUDGET"
  escrowLocked: boolean
  version: number
  rewards: RewardResponseDto[]
  nextStep: string
  createdAt: string
  updatedAt: string
}

export interface AllCampaignsViewDataDto {
  /** Over every matching campaign, not just this page */
  summary: AllCampaignsKpiSummaryDto
  campaigns: CampaignResponseDto[]
  /** Matching campaigns */
  total: number
  /** Page size; null when no limit was asked for (all returned) */
  limit?: number | null
  offset: number
}

export interface SetAudienceChannelsDto {
  channel?: "IN_STORE" | "ONLINE" | "ALL"
  /** Audience segment name or tier */
  targetAudience?: string
  /** Target geographic regions/states */
  targetGeography?: string[]
  /** Eligible product SKU IDs */
  includedSkus?: string[]
  /** Excluded product SKU IDs */
  excludedSkus?: string[]
  /** Permitted merchant IDs */
  merchantWhitelist?: string[]
  /** Prohibited merchant IDs */
  merchantBlacklist?: string[]
}

export interface CreateRewardDto {
  /** Name of this reward tier/cadre */
  name: string
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  /**
   * Rule that triggers the reward. Only the ruleConfig fields listed for this type apply.
   *
   * - **FIRST_TIME_CUSTOMERS**: No ruleConfig fields required. Default: awarded on the customer's first completed purchase.
   * - **BY_FREQUENCY**: ruleConfig.frequencyCount (default 1) and ruleConfig.frequencyWindowDays (default 30).
   * - **BY_VALUE**: ruleConfig.valueThreshold (default 0).
   * - **DURATION_OF_PATRONAGE**: ruleConfig.durationDays (default 30).
   * - **REWARD_REFERRAL**: No ruleConfig fields required. Fires only for evaluation events with gamificationTrigger = REFERRAL.
   * - **REWARD_PER_PURCHASE**: No ruleConfig fields required. Fires on every qualifying purchase.
   * - **EVENT**: ruleConfig.eventKind (NEW_YEARS, BIRTHDAY, DATE_BASED, PURCHASE_ANNIVERSARY) labels the event greetings. Eligibility comes from the evaluate request: when it sends eventDate (e.g. the customer's birthday), the reward fires only if that month and day match today (UTC); when it sends none, the reward fires on every qualifying purchase. ruleConfig.eventDate is stored but not used.
   * - **BEHAVIOR_GAMIFICATION**: ruleConfig.gamificationTrigger is optional. Omit it to match any trigger.
   * - **REACTIVATION_DORMANCY**: ruleConfig.inactivityDays (default 30).
   * - **INACTIVITY_DEAD_TIME**: At least one of: ruleConfig.inactivityDaysMin / inactivityDaysMax (T1 to T2 days since last purchase), ruleConfig.deadTimeDaysOfWeek, or ruleConfig.deadTimeStartHourUtc together with ruleConfig.deadTimeEndHourUtc. All specified conditions must match.
   */
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  /** Rule parameters. Read the fields for the chosen ruleType. Missing values fall back to the defaults listed in ruleType. */
  ruleConfig?: RewardRuleConfigDto
  /**
   * Prize given when the rule matches. Each prize type needs its own field, enforced with 400 if missing.
   *
   * - **POINTS**: Enforced: prizeValue > 0 or prizePercent > 0. Drawn from the campaign escrow budget. prizePercent (e.g. 5 = 5% of transactionAmount) takes precedence when set; still capped by maxRewardPerTxn and remaining budget.
   * - **COUPON**: Enforced: couponDetails is required.
   * - **GIFT**: Enforced: giftDetails.name is required. giftDetails.isPhysical is required.
   * - **RAFFLE_DRAW**: Enforced: raffleDetails.ticketCount must be greater than 0.
   */
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  /** Fixed POINTS prize. Required (>0) when prizeType = POINTS and prizePercent is not set. Drawn from campaign escrow. */
  prizeValue?: number
  /** Percentage of transactionAmount for POINTS (e.g. 5 = 5%). When set, takes precedence over prizeValue. Still capped by maxRewardPerTxn and campaign budget. Never hard-code rates in callers — configure them here. */
  prizePercent?: number
  /** Required when prizeType = GIFT (name and isPhysical). */
  giftDetails?: GiftDetailsDto
  /** Required when prizeType = COUPON. */
  couponDetails?: CouponDetailsDto
  /** Required when prizeType = RAFFLE_DRAW (ticketCount greater than 0). */
  raffleDetails?: RaffleDetailsDto
  /** Max times a single customer can earn this reward */
  maxRewardPerUser?: number
  /** Max reward per single transaction */
  maxRewardPerTxn?: number
}

export interface RewardResponseDto {
  id: string
  reference: string
  campaignId: string
  name: string
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  ruleConfig?: RewardRuleConfigDto
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  prizeValue?: number | null
  /** Percentage of transaction amount when set. */
  prizePercent?: number | null
  giftDetails?: GiftDetailsDto
  couponDetails?: CouponDetailsDto
  raffleDetails?: RaffleDetailsDto
  maxRewardPerUser?: number | null
  maxRewardPerTxn?: number | null
  status: "ACTIVE" | "PAUSED"
  /** Library template this reward was copied from; null when created inline on the campaign. */
  templateId?: string | null
  /** Template version this copy was taken from. */
  templateVersion?: number | null
  templateOverrides?: RewardTemplateOverridesDto
  createdAt: string
  updatedAt: string
}

export interface BulkSetRewardsDto {
  /** List of rule-action rewards for this campaign */
  rewards: CreateRewardDto[]
}

export interface LinkRewardTemplateDto {
  /** Template id or RWT_... reference from your reward library. */
  templateId: string
  /** Optional per-campaign amounts. The rule and prize type always come from the template. */
  overrides?: RewardTemplateOverridesDto
}

export interface SyncRewardTemplateDto {
  /** Replaces the stored overrides. Omit to keep the overrides chosen when the template was linked. */
  overrides?: RewardTemplateOverridesDto
}

export interface UpdateRewardDto {
  /** Name of this reward tier/cadre */
  name: string
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  /**
   * Rule that triggers the reward. Only the ruleConfig fields listed for this type apply.
   *
   * - **FIRST_TIME_CUSTOMERS**: No ruleConfig fields required. Default: awarded on the customer's first completed purchase.
   * - **BY_FREQUENCY**: ruleConfig.frequencyCount (default 1) and ruleConfig.frequencyWindowDays (default 30).
   * - **BY_VALUE**: ruleConfig.valueThreshold (default 0).
   * - **DURATION_OF_PATRONAGE**: ruleConfig.durationDays (default 30).
   * - **REWARD_REFERRAL**: No ruleConfig fields required. Fires only for evaluation events with gamificationTrigger = REFERRAL.
   * - **REWARD_PER_PURCHASE**: No ruleConfig fields required. Fires on every qualifying purchase.
   * - **EVENT**: ruleConfig.eventKind (NEW_YEARS, BIRTHDAY, DATE_BASED, PURCHASE_ANNIVERSARY) labels the event greetings. Eligibility comes from the evaluate request: when it sends eventDate (e.g. the customer's birthday), the reward fires only if that month and day match today (UTC); when it sends none, the reward fires on every qualifying purchase. ruleConfig.eventDate is stored but not used.
   * - **BEHAVIOR_GAMIFICATION**: ruleConfig.gamificationTrigger is optional. Omit it to match any trigger.
   * - **REACTIVATION_DORMANCY**: ruleConfig.inactivityDays (default 30).
   * - **INACTIVITY_DEAD_TIME**: At least one of: ruleConfig.inactivityDaysMin / inactivityDaysMax (T1 to T2 days since last purchase), ruleConfig.deadTimeDaysOfWeek, or ruleConfig.deadTimeStartHourUtc together with ruleConfig.deadTimeEndHourUtc. All specified conditions must match.
   */
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  /** Rule parameters. Read the fields for the chosen ruleType. Missing values fall back to the defaults listed in ruleType. */
  ruleConfig?: RewardRuleConfigDto
  /**
   * Prize given when the rule matches. Each prize type needs its own field, enforced with 400 if missing.
   *
   * - **POINTS**: Enforced: prizeValue > 0 or prizePercent > 0. Drawn from the campaign escrow budget. prizePercent (e.g. 5 = 5% of transactionAmount) takes precedence when set; still capped by maxRewardPerTxn and remaining budget.
   * - **COUPON**: Enforced: couponDetails is required.
   * - **GIFT**: Enforced: giftDetails.name is required. giftDetails.isPhysical is required.
   * - **RAFFLE_DRAW**: Enforced: raffleDetails.ticketCount must be greater than 0.
   */
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  /** Fixed POINTS prize. Required (>0) when prizeType = POINTS and prizePercent is not set. Drawn from campaign escrow. */
  prizeValue?: number
  /** Percentage of transactionAmount for POINTS (e.g. 5 = 5%). When set, takes precedence over prizeValue. Still capped by maxRewardPerTxn and campaign budget. Never hard-code rates in callers — configure them here. */
  prizePercent?: number
  /** Required when prizeType = GIFT (name and isPhysical). */
  giftDetails?: GiftDetailsDto
  /** Required when prizeType = COUPON. */
  couponDetails?: CouponDetailsDto
  /** Required when prizeType = RAFFLE_DRAW (ticketCount greater than 0). */
  raffleDetails?: RaffleDetailsDto
  /** Max times a single customer can earn this reward */
  maxRewardPerUser?: number
  /** Max reward per single transaction */
  maxRewardPerTxn?: number
  status?: "ACTIVE" | "PAUSED"
}

export interface RewardApiResponseDto {
  success: boolean
  message: string
  timestamp: string
}

export interface SetCampaignBudgetDto {
  /** Optional per-request callback: events from this call go only to this URL (not to the webhook URL), signed with your webhook secret. HTTPS, public, and its host must match one of your webhook's callbackDomains (PATCH /webhook); otherwise 400 CALLBACK_URL_NOT_ALLOWED. Needs a webhook (400 WEBHOOK_NOT_SET). */
  callbackUrl?: string
  /** Alias of callbackUrl (callbackUrl wins when both are sent) */
  notificationUrl?: string
  /** Total campaign budget in NGN locked into escrow */
  totalBudget: number
  /** Daily spending limit in NGN (resets at midnight) */
  dailyBudgetCap?: number
  /** Maximum total redemptions allowed across all users */
  maxRedemptionsQuota?: number
  fundingSource?: "MERCHANT_WALLET" | "BRAND_POOL" | "NUMONI_MARKETING_BUDGET"
}

export interface CampaignBudgetResponseDto {
  campaignReference: string
  totalBudget: number
  allocatedBudget: number
  spentBudget: number
  remainingBudget: number
  escrowLocked: boolean
  escrowEntryReference: string
  /** PENDING_APPROVAL when the budget is above the approval limit */
  status?: "DRAFT" | "SCHEDULED" | "ACTIVE" | "PAUSED" | "PENDING_APPROVAL" | "COMPLETED" | "CANCELLED"
  approvalStatus?: "NOT_REQUIRED" | "PENDING" | "APPROVED" | "REJECTED"
  /** START_CAMPAIGN, or AWAITING_ADMIN_APPROVAL when the budget needs approval */
  nextStep: string
}

export interface CreateRewardTemplateDto {
  /** Name of this reward tier/cadre */
  name: string
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  /**
   * Rule that triggers the reward. Only the ruleConfig fields listed for this type apply.
   *
   * - **FIRST_TIME_CUSTOMERS**: No ruleConfig fields required. Default: awarded on the customer's first completed purchase.
   * - **BY_FREQUENCY**: ruleConfig.frequencyCount (default 1) and ruleConfig.frequencyWindowDays (default 30).
   * - **BY_VALUE**: ruleConfig.valueThreshold (default 0).
   * - **DURATION_OF_PATRONAGE**: ruleConfig.durationDays (default 30).
   * - **REWARD_REFERRAL**: No ruleConfig fields required. Fires only for evaluation events with gamificationTrigger = REFERRAL.
   * - **REWARD_PER_PURCHASE**: No ruleConfig fields required. Fires on every qualifying purchase.
   * - **EVENT**: ruleConfig.eventKind (NEW_YEARS, BIRTHDAY, DATE_BASED, PURCHASE_ANNIVERSARY) labels the event greetings. Eligibility comes from the evaluate request: when it sends eventDate (e.g. the customer's birthday), the reward fires only if that month and day match today (UTC); when it sends none, the reward fires on every qualifying purchase. ruleConfig.eventDate is stored but not used.
   * - **BEHAVIOR_GAMIFICATION**: ruleConfig.gamificationTrigger is optional. Omit it to match any trigger.
   * - **REACTIVATION_DORMANCY**: ruleConfig.inactivityDays (default 30).
   * - **INACTIVITY_DEAD_TIME**: At least one of: ruleConfig.inactivityDaysMin / inactivityDaysMax (T1 to T2 days since last purchase), ruleConfig.deadTimeDaysOfWeek, or ruleConfig.deadTimeStartHourUtc together with ruleConfig.deadTimeEndHourUtc. All specified conditions must match.
   */
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  /** Rule parameters. Read the fields for the chosen ruleType. Missing values fall back to the defaults listed in ruleType. */
  ruleConfig?: RewardRuleConfigDto
  /**
   * Prize given when the rule matches. Each prize type needs its own field, enforced with 400 if missing.
   *
   * - **POINTS**: Enforced: prizeValue > 0 or prizePercent > 0. Drawn from the campaign escrow budget. prizePercent (e.g. 5 = 5% of transactionAmount) takes precedence when set; still capped by maxRewardPerTxn and remaining budget.
   * - **COUPON**: Enforced: couponDetails is required.
   * - **GIFT**: Enforced: giftDetails.name is required. giftDetails.isPhysical is required.
   * - **RAFFLE_DRAW**: Enforced: raffleDetails.ticketCount must be greater than 0.
   */
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  /** Fixed POINTS prize. Required (>0) when prizeType = POINTS and prizePercent is not set. Drawn from campaign escrow. */
  prizeValue?: number
  /** Percentage of transactionAmount for POINTS (e.g. 5 = 5%). When set, takes precedence over prizeValue. Still capped by maxRewardPerTxn and campaign budget. Never hard-code rates in callers — configure them here. */
  prizePercent?: number
  /** Required when prizeType = GIFT (name and isPhysical). */
  giftDetails?: GiftDetailsDto
  /** Required when prizeType = COUPON. */
  couponDetails?: CouponDetailsDto
  /** Required when prizeType = RAFFLE_DRAW (ticketCount greater than 0). */
  raffleDetails?: RaffleDetailsDto
  /** Max times a single customer can earn this reward */
  maxRewardPerUser?: number
  /** Max reward per single transaction */
  maxRewardPerTxn?: number
}

export interface RewardTemplateResponseDto {
  id: string
  reference: string
  merchantId: string
  name: string
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  ruleConfig?: RewardRuleConfigDto
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  prizeValue?: number | null
  giftDetails?: GiftDetailsDto
  couponDetails?: CouponDetailsDto
  raffleDetails?: RaffleDetailsDto
  maxRewardPerUser?: number | null
  maxRewardPerTxn?: number | null
  /** Starts at 1 and increases on every edit. */
  version: number
  status: "ACTIVE" | "ARCHIVED"
  /** Campaign rewards currently copied from this template. */
  linkedRewardCount: number
  createdAt: string
  updatedAt: string
}

export interface UpdateRewardTemplateDto {
  /** Name of this reward tier/cadre */
  name?: string
  rewardDirection?: "FORWARD_REWARD" | "BACKWARD_REWARD"
  /**
   * Rule that triggers the reward. Only the ruleConfig fields listed for this type apply.
   *
   * - **FIRST_TIME_CUSTOMERS**: No ruleConfig fields required. Default: awarded on the customer's first completed purchase.
   * - **BY_FREQUENCY**: ruleConfig.frequencyCount (default 1) and ruleConfig.frequencyWindowDays (default 30).
   * - **BY_VALUE**: ruleConfig.valueThreshold (default 0).
   * - **DURATION_OF_PATRONAGE**: ruleConfig.durationDays (default 30).
   * - **REWARD_REFERRAL**: No ruleConfig fields required. Fires only for evaluation events with gamificationTrigger = REFERRAL.
   * - **REWARD_PER_PURCHASE**: No ruleConfig fields required. Fires on every qualifying purchase.
   * - **EVENT**: ruleConfig.eventKind (NEW_YEARS, BIRTHDAY, DATE_BASED, PURCHASE_ANNIVERSARY) labels the event greetings. Eligibility comes from the evaluate request: when it sends eventDate (e.g. the customer's birthday), the reward fires only if that month and day match today (UTC); when it sends none, the reward fires on every qualifying purchase. ruleConfig.eventDate is stored but not used.
   * - **BEHAVIOR_GAMIFICATION**: ruleConfig.gamificationTrigger is optional. Omit it to match any trigger.
   * - **REACTIVATION_DORMANCY**: ruleConfig.inactivityDays (default 30).
   * - **INACTIVITY_DEAD_TIME**: At least one of: ruleConfig.inactivityDaysMin / inactivityDaysMax (T1 to T2 days since last purchase), ruleConfig.deadTimeDaysOfWeek, or ruleConfig.deadTimeStartHourUtc together with ruleConfig.deadTimeEndHourUtc. All specified conditions must match.
   */
  ruleType?: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  /** Rule parameters. Read the fields for the chosen ruleType. Missing values fall back to the defaults listed in ruleType. */
  ruleConfig?: RewardRuleConfigDto
  /**
   * Prize given when the rule matches. Each prize type needs its own field, enforced with 400 if missing.
   *
   * - **POINTS**: Enforced: prizeValue > 0 or prizePercent > 0. Drawn from the campaign escrow budget. prizePercent (e.g. 5 = 5% of transactionAmount) takes precedence when set; still capped by maxRewardPerTxn and remaining budget.
   * - **COUPON**: Enforced: couponDetails is required.
   * - **GIFT**: Enforced: giftDetails.name is required. giftDetails.isPhysical is required.
   * - **RAFFLE_DRAW**: Enforced: raffleDetails.ticketCount must be greater than 0.
   */
  prizeType?: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  /** Fixed POINTS prize. Required (>0) when prizeType = POINTS and prizePercent is not set. Drawn from campaign escrow. */
  prizeValue?: number
  /** Percentage of transactionAmount for POINTS (e.g. 5 = 5%). When set, takes precedence over prizeValue. Still capped by maxRewardPerTxn and campaign budget. Never hard-code rates in callers — configure them here. */
  prizePercent?: number
  /** Required when prizeType = GIFT (name and isPhysical). */
  giftDetails?: GiftDetailsDto
  /** Required when prizeType = COUPON. */
  couponDetails?: CouponDetailsDto
  /** Required when prizeType = RAFFLE_DRAW (ticketCount greater than 0). */
  raffleDetails?: RaffleDetailsDto
  /** Max times a single customer can earn this reward */
  maxRewardPerUser?: number
  /** Max reward per single transaction */
  maxRewardPerTxn?: number
}

export interface DeleteRewardTemplateResultDto {
  /**
   * DELETED when the template was never used; ARCHIVED when campaigns or issued rewards still reference it.
   */
  outcome: "DELETED" | "ARCHIVED"
  /** The archived template; null when deleted. */
  template?: RewardTemplateResponseDto
}

export interface EvaluateCampaignsDto {
  /** Optional per-request callback: events from this call go only to this URL (not to the webhook URL), signed with your webhook secret. HTTPS, public, and its host must match one of your webhook's callbackDomains (PATCH /webhook); otherwise 400 CALLBACK_URL_NOT_ALLOWED. Needs a webhook (400 WEBHOOK_NOT_SET). */
  callbackUrl?: string
  /** Alias of callbackUrl (callbackUrl wins when both are sent) */
  notificationUrl?: string
  /** Merchant ID where the transaction or event occurred */
  merchantId: string
  /** Universal user ID of customer */
  customerUniversalId: string
  /** Idempotency transaction reference from Payment/Order MS */
  transactionRef: string
  /** Total purchase amount in NGN */
  transactionAmount: number
  /** List of product SKU IDs purchased */
  skuIds?: string[]
  /** Decides EVENT rewards. Send the customer's event date (e.g. birthday, any year): EVENT rewards fire only when its month and day match today (UTC). If omitted, EVENT rewards fire on every qualifying purchase. */
  eventDate?: string
  gamificationTrigger?: "REFERRAL" | "UGC_SHARING" | "REVIEW" | "PRODUCT_PURCHASE"
}

export interface CampaignEvaluationResponseDto {
  transactionRef: string
  customerUniversalId: string
  merchantId: string
  totalPointsAwarded: number
  results: CampaignEvaluationResultItemDto[]
  evaluatedAt: string
}

export interface ReverseEvaluationDto {
  /** Optional per-request callback: events from this call go only to this URL (not to the webhook URL), signed with your webhook secret. HTTPS, public, and its host must match one of your webhook's callbackDomains (PATCH /webhook); otherwise 400 CALLBACK_URL_NOT_ALLOWED. Needs a webhook (400 WEBHOOK_NOT_SET). */
  callbackUrl?: string
  /** Alias of callbackUrl (callbackUrl wins when both are sent) */
  notificationUrl?: string
  /** Reason for compensating reversal (e.g. order refund, chargeback) */
  reason: string
}

export interface RewardReversalResponseDto {
  issuanceReference: string
  transactionRef: string
  campaignReference: string
  pointsReversed: number
  budgetRestored: number
  status: "MINTED" | "REVERSED" | "EXPIRED"
  reversedAt: string
}

export interface CampaignLedgerResponseDto {
  campaignReference: string
  totalBudget: number
  spentBudget: number
  remainingBudget: number
  ledger: EscrowLedgerItemDto[]
}

export interface CampaignGuardrailResponseDto {
  key: string
  maxCampaignBudgetCap: number
  maxRewardPercentCap: number
  globalDailyPointQuota: number
  requireApprovalAboveBudget: number
  updatedByUniversalId: string | null
  updatedAt: string
}

export interface UpdateGuardrailDto {
  /** Maximum total budget allowed for any merchant campaign */
  maxCampaignBudgetCap?: number
  /** Maximum reward percent cap */
  maxRewardPercentCap?: number
  /** Platform-wide daily point quota cap */
  globalDailyPointQuota?: number
  /** Budget threshold triggering admin approval requirement */
  requireApprovalAboveBudget?: number
}

export interface AdminCampaignOverrideDto {
  /** Grant admin budget approval */
  adminApproved?: boolean
  status?: "DRAFT" | "SCHEDULED" | "ACTIVE" | "PAUSED" | "PENDING_APPROVAL" | "COMPLETED" | "CANCELLED"
  /** Override merchant whitelist */
  merchantWhitelist?: string[]
  /** Override merchant blacklist */
  merchantBlacklist?: string[]
}

export interface QueueStatusResponseDto {
  mode: string
  isRedisConnected: boolean
  campaignLifecycle: QueueStatusCountsDto
  rewardEvents: QueueStatusCountsDto
  campaignTimeTriggers: QueueStatusCountsDto
  /** Durable outbox of events sent to other services */
  outbox: OutboxCountsDto
  /** Which delivery targets are switched on */
  delivery: DeliveryTargetsDto
}

export interface QueueSweepResultDto {
  campaignsActivated: number
  campaignsCompleted: number
  escrowReleasedAmount: number
  sweptAt: string
}

export interface CouponSweepResultDto {
  couponsExpired: number
  warningsDispatched: number
  sweptAt: string
}

export interface EngagementSweepResultDto {
  dormantCount: number
  eventCount: number
  sweptAt: string
}

export interface EscrowAuditResultDto {
  campaignsAudited: number
  discrepanciesFound: number
  sweptAt: string
}

export interface ProgressArchivalResultDto {
  recordsArchived: number
  sweptAt: string
}

export interface ReplayOutboxDto {
  /** Which outbox events to replay. Default: PENDING and FAILED. HELD events are replayed only when you list HELD here (they were kept back because their delivery was switched off). DELIVERED events are never replayed. */
  statuses?: ("PENDING" | "HELD" | "DELIVERED" | "FAILED" | "RECORDED")[]
  /** Maximum events to replay in one call (oldest first) */
  limit?: number
}

export interface ReplayOutboxResultDto {
  /** bullmq-redis: re-queued; in-memory-fallback: sent directly */
  mode: string
  /** Re-queued for delivery (queue on) */
  requeued: number
  /** Delivered directly (queue off) */
  delivered: number
  /** Direct delivery failed (queue off) */
  failed: number
  /** Left HELD because delivery to the target is still switched off */
  held: number
}

export interface RaffleDrawResultDto {
  winnerTicket: string | null
  customerUniversalId: string | null
  totalTickets: number
  drawnAt: string
}

export interface RewardOptInDto {
  /** Universal User ID (defaults to JWT subject) */
  universalId?: string
  userType?: "CUSTOMER" | "SME_MERCHANT" | "ENTERPRISE_MERCHANT" | "BRAND_MERCHANT" | "FINTECH_MERCHANT" | "RESELLER" | "ADMIN" | "SERVICE" | "SYSTEM"
  appId?: string
}

export interface OptInResponseDto {
  reference: string
  universalId: string
  serviceName: string
  /** True if newly provisioned in this service */
  isNew: boolean
  optedInAt: string
}

export interface AllCampaignsKpiSummaryDto {
  totalCampaigns: number
  activeCampaigns: number
  scheduledCampaigns: number
  draftCampaigns: number
  completedCampaigns: number
  totalAllocatedBudget: number
  totalSpentBudget: number
  totalRemainingBudget: number
  totalRedemptionsCount: number
}

export interface RewardRuleConfigDto {
  /** BY_FREQUENCY only. Visits or purchases needed inside the window. Default 1. */
  frequencyCount?: number
  /**
   * BY_FREQUENCY only. Rolling window in days. Default 30. When paired with REACTIVATION_DORMANCY it must be longer than inactivityDays.
   */
  frequencyWindowDays?: number
  /** BY_VALUE only. Cumulative spend threshold in NGN. Default 0. */
  valueThreshold?: number
  /** DURATION_OF_PATRONAGE only. Days since the customer's first purchase. Default 30. */
  durationDays?: number
  /**
   * EVENT only. Type of date-based event. Labels the event greetings the daily engagement sweep sends; it does not decide eligibility (see evaluate `eventDate`).
   */
  eventKind?: "NEW_YEARS" | "BIRTHDAY" | "DATE_BASED" | "PURCHASE_ANNIVERSARY"
  /**
   * EVENT only, optional. Stored with the reward but **not used for eligibility**: EVENT rewards fire based on the `eventDate` sent in POST /campaigns/evaluate.
   */
  eventDate?: string
  /** BEHAVIOR_GAMIFICATION only, optional. Omit to match any trigger. */
  gamificationTrigger?: "REFERRAL" | "UGC_SHARING" | "REVIEW" | "PRODUCT_PURCHASE"
  /** REACTIVATION_DORMANCY only. Days without a purchase before the reward applies. Default 30. */
  inactivityDays?: number
  /**
   * INACTIVITY_DEAD_TIME only. T1: minimum days since last purchase. Use with inactivityDaysMax or another dead-time condition.
   */
  inactivityDaysMin?: number
  /**
   * INACTIVITY_DEAD_TIME only. T2: maximum days since last purchase. Use with inactivityDaysMin or another dead-time condition.
   */
  inactivityDaysMax?: number
  /** INACTIVITY_DEAD_TIME only. Days of the week the reward applies (UTC). */
  deadTimeDaysOfWeek?: ("MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY")[]
  /** INACTIVITY_DEAD_TIME only. Start hour UTC (0-23). Must be sent together with deadTimeEndHourUtc. */
  deadTimeStartHourUtc?: number
  /** INACTIVITY_DEAD_TIME only. End hour UTC (0-23). Must be sent together with deadTimeStartHourUtc. */
  deadTimeEndHourUtc?: number
  /** Any rule type, optional. Transactions below this amount are skipped for this reward. */
  minSpend?: number
}

export interface GiftDetailsDto {
  /** Whether the gift is a tangible physical item */
  isPhysical: boolean
  /** Gift name */
  name: string
  /** Gift description / specs */
  description?: string
  /** Fulfillment / delivery pickup instructions */
  deliveryInstructions?: string
}

export interface CouponDetailsDto {
  /** Pre-generated coupon code or prefix */
  couponCode?: string
  /** Coupon validity period in days */
  expiryDays?: number
  /** Coupon discount percentage */
  discountPercent?: number
}

export interface RaffleDetailsDto {
  /** Number of raffle tickets awarded */
  ticketCount: number
  /** Prize pool description */
  prizeDescription?: string
}

export interface RewardTemplateOverridesDto {
  /** Replaces the template prizeValue for this campaign. */
  prizeValue?: number
  /** Replaces the template maxRewardPerUser for this campaign. */
  maxRewardPerUser?: number
  /** Replaces the template maxRewardPerTxn for this campaign. */
  maxRewardPerTxn?: number
  /** Replaces ruleConfig.minSpend for this campaign. */
  minSpend?: number
}

export interface CampaignEvaluationResultItemDto {
  campaignId: string
  campaignReference: string
  campaignName: string
  rewardId: string
  rewardReference: string
  rewardName: string
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  rewardPoints: number
  budgetDeducted: number
  issuedCouponCode?: string | null
  couponExpiresAt?: string | null
  giftDescription?: string | null
  raffleTickets?: number | null
  /** COUPON: discount percent */
  couponDiscountPercent?: number | null
  /** GIFT: what the merchant delivers */
  gift?: EvaluationGiftDto
  /** RAFFLE_DRAW: the prize the winner gets */
  rafflePrizeDescription?: string | null
  /** AUTOMATIC (points), PENDING (merchant must deliver; mark it with POST /issuances/:ref/fulfil), DRAW_PENDING (raffle), FULFILLED, EXPIRED, CANCELLED */
  deliveryState?: string
  issuanceReference: string
  status: "MINTED" | "REVERSED" | "EXPIRED"
}

export interface EscrowLedgerItemDto {
  reference: string
  entryType: "LOCK" | "TOP_UP" | "DRAWDOWN" | "REVERSAL_CREDIT" | "RELEASE"
  amount: number
  balanceBefore: number
  balanceAfter: number
  relatedIssuanceRef?: string | null
  actorUniversalId: string
  note?: string | null
  createdAt: string
}

export interface QueueStatusCountsDto {
  waiting: number
  active: number
  delayed: number
  completed: number
  failed: number
}

export interface OutboxCountsDto {
  /** Waiting to be sent */
  pending: number
  /** Kept back because delivery to the target is switched off */
  held: number
  delivered: number
  /** Retries used up; replay once the cause is fixed */
  failed: number
}

export interface DeliveryTargetsDto {
  /** REWARD_DELIVERY_CARD (card-ms) */
  CARD: boolean
  /** REWARD_DELIVERY_POINTS (points crediting) */
  POINTS: boolean
  /** REWARD_DELIVERY_BUDGET (returning unspent campaign budget to the merchant wallet; default on) */
  BUDGET: boolean
  /** REWARD_DELIVERY_NOTIFICATIONS (notifications-ms) */
  NOTIFICATIONS: boolean
  /** REWARD_DELIVERY_WEBHOOK (merchants' own webhook URLs; default on) */
  WEBHOOK: boolean
}

export interface UpdateCampaignDto {
  /** Any time */
  name?: string
  /** Any time */
  description?: string
  /** Only before the campaign starts (DRAFT or SCHEDULED) */
  startDate?: string
  /** Earlier or later, but not in the past and not before the start. Not after the campaign ended. */
  endDate?: string
}

export interface CampaignStatsDto {
  campaignReference: string
  name: string
  status: "DRAFT" | "SCHEDULED" | "ACTIVE" | "PAUSED" | "PENDING_APPROVAL" | "COMPLETED" | "CANCELLED"
  /** Purchases checked against this campaign (recorded since reconciliation was added) */
  purchasesEvaluated: number
  /** Rewards issued, including those later reversed */
  rewardsIssued: number
  rewardsReversed: number
  /** Customers who received at least one reward */
  uniqueCustomers: number
  pointsIssued: number
  /** Points refunds recovered */
  pointsReversed: number
  netPoints: number
  budgetTotal: number
  budgetSpent: number
  budgetRemaining: number
  prizesOutstanding: CampaignPrizesOutstandingDto
}

export interface CampaignPrizesOutstandingDto {
  /** Coupons won, not redeemed, not expired */
  COUPON: number
  /** Gifts won, not delivered */
  GIFT: number
  /** Raffle winners whose prize is not delivered */
  RAFFLE_DRAW: number
}

export interface ApproveBudgetDto {
  /** Shown to the merchant */
  note?: string
}

export interface RejectBudgetDto {
  /** Shown to the merchant */
  reason: string
}

export interface MerchantBalanceDto {
  merchantId: string
  /** Points in your own wallet, free to lock into campaigns */
  freePoints: string
  /** Sum of the campaigns below */
  lockedPoints: string
  /** Wallet-funded campaigns that hold points, or are not finished */
  campaigns: CampaignLockedPointsDto[]
  asOf: string
}

export interface CampaignLockedPointsDto {
  campaignReference: string
  name: string
  status: "DRAFT" | "SCHEDULED" | "ACTIVE" | "PAUSED" | "PENDING_APPROVAL" | "COMPLETED" | "CANCELLED"
  /** Points in the campaign's holding wallet (Wallet MS) */
  lockedPoints: string
}

export interface CouponLookupResponseDto {
  code: string
  /** True only when state is VALID: honour it, then call fulfil */
  valid: boolean
  /** VALID, REDEEMED (already fulfilled), EXPIRED or CANCELLED (reward reversed) */
  state: string
  issuanceReference: string
  customerUniversalId: string
  campaignReference: string
  discountPercent?: number | null
  expiresAt?: string | null
  issuedAt: string
  redeemedAt?: string | null
  /** True for a code issued before codes were unique, shared by several prizes; the newest prize is shown */
  sharedCode: boolean
}

export interface OutstandingPrizesResponseDto {
  merchantId: string
  total: number
  limit: number
  offset: number
  items: OutstandingPrizeDto[]
}

export interface OutstandingPrizeDto {
  issuanceReference: string
  customerUniversalId: string
  campaignReference: string
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  couponCode?: string | null
  couponExpiresAt?: string | null
  couponDiscountPercent?: number | null
  gift?: EvaluationGiftDto
  rafflePrizeDescription?: string | null
  issuedAt: string
}

export interface FulfilPrizeDto {
  /** Free text kept with the prize */
  note?: string
}

export interface FulfilPrizeResponseDto {
  issuanceReference: string
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  status: "MINTED" | "REVERSED" | "EXPIRED"
  deliveryState: string
  fulfilledAt: string
  /** Who marked it delivered (merchant or sub-admin universalId) */
  fulfilledBy: string
  /** API key used, when marked through the partner API */
  fulfilledByKeyRef?: string | null
  note?: string | null
  /** True when it had already been marked; nothing changed */
  alreadyFulfilled: boolean
}

export interface TransactionReconciliationDto {
  merchantId: string
  transactionRef: string
  /** Always true here (an unknown transaction is 404 TRANSACTION_NOT_FOUND) */
  received: boolean
  customerUniversalId: string
  transactionAmount?: number | null
  /** First evaluation (null for purchases rewarded before evaluations were recorded) */
  firstEvaluatedAt?: string | null
  lastEvaluatedAt?: string | null
  /** Times the purchase was evaluated (an unrewarded purchase sent again is evaluated again) */
  evaluationCount: number
  /** Campaigns the purchase was checked against */
  campaignsEvaluated: string[]
  rewarded: boolean
  /** Points issued by this purchase and not reversed */
  netPoints: number
  issuances: TransactionIssuanceDto[]
}

export interface TransactionIssuanceDto {
  issuanceReference: string
  campaignReference: string
  campaignName: string
  rewardReference: string
  rewardName: string
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  points: number
  /** MINTED, REVERSED or EXPIRED (coupon lapsed) */
  status: "MINTED" | "REVERSED" | "EXPIRED"
  issuedAt: string
  reversal?: TransactionReversalDto | null
  couponCode?: string | null
  couponExpiresAt?: string | null
  couponDiscountPercent?: number | null
  gift?: EvaluationGiftDto | null
  raffleTickets?: string | null
  rafflePrizeDescription?: string | null
  raffleWinner: boolean
  /** AUTOMATIC, PENDING, FULFILLED, DRAW_PENDING, EXPIRED, CANCELLED */
  deliveryState: string
  fulfilledAt?: string | null
}

export interface TransactionReversalDto {
  reversedAt: string | null
  reason?: string | null
  /** Points the refund recovered (less when the customer had spent them) */
  pointsRecovered: number
  /** Points the refund could not take back */
  shortfallPoints: number
}

export interface EvaluationGiftDto {
  name: string
  description?: string | null
  isPhysical: boolean
  deliveryInstructions?: string | null
}

export interface EventFeedResponseDto {
  merchantId: string
  events: FeedEventDto[]
  /** More events after the last one returned */
  hasMore: boolean
  /** Pass as 'after' for the next page (null when the feed is empty) */
  nextAfter?: string | null
}

export interface FeedEventDto {
  /** Same as Numoni-Event-Id on a webhook delivery */
  id: string
  type: string
  createdAt: string
  merchantId: string
  data: Record<string, unknown>
}

export interface OffersResponseDto {
  merchantId: string
  offers: OfferDto[]
}

export interface OfferDto {
  campaignReference: string
  name: string
  description?: string | null
  channel: "IN_STORE" | "ONLINE" | "ALL"
  startDate?: string | null
  endDate?: string | null
  rewards: OfferRewardDto[]
}

export interface OfferRewardDto {
  rewardReference: string
  name: string
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  rewardDirection: "FORWARD_REWARD" | "BACKWARD_REWARD"
  rule: OfferRuleDto
  prize: OfferPrizeDto
  /** How many times one customer can win this reward */
  maxPerCustomer?: number | null
}

export interface OfferRuleDto {
  /** BY_FREQUENCY: purchases needed */
  frequencyCount?: number
  /** BY_FREQUENCY: window in days */
  frequencyWindowDays?: number
  /** BY_VALUE: spend needed (₦) */
  valueThreshold?: number
  /** DURATION_OF_PATRONAGE: days since first purchase */
  durationDays?: number
  /** Minimum purchase amount (₦) */
  minSpend?: number
  eventKind?: string
  gamificationTrigger?: string
  /** REACTIVATION_DORMANCY: days without a purchase */
  inactivityDays?: number
  deadTimeDaysOfWeek?: string[]
  deadTimeStartHourUtc?: number
  deadTimeEndHourUtc?: number
}

export interface OfferPrizeDto {
  type: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  /** POINTS: fixed points per reward */
  points?: number | null
  /** POINTS: percent of the purchase amount */
  percentOfPurchase?: number | null
  /** POINTS: most points per purchase */
  maxPointsPerPurchase?: number | null
  /** GIFT name */
  giftName?: string | null
  giftDescription?: string | null
  giftIsPhysical?: boolean | null
  /** COUPON discount percent */
  couponDiscountPercent?: number | null
  /** COUPON valid for N days after it is won */
  couponExpiryDays?: number | null
  /** RAFFLE_DRAW tickets per qualifying purchase */
  raffleTicketsPerEntry?: number | null
  /** RAFFLE_DRAW prize */
  rafflePrizeDescription?: string | null
}

export interface CustomerPointsEarnedResponseDto {
  merchantId: string
  customerUniversalId: string
  /** Points issued by this merchant to this customer */
  pointsIssued: number
  /** Points taken back by refunds (what was actually recovered from the wallet) */
  pointsReversed: number
  /** pointsIssued − pointsReversed. Not the wallet balance, which includes other merchants and spending */
  netPoints: number
  /** POINTS rewards issued (including reversed ones) */
  rewardsCount: number
  reversedCount: number
  lastEarnedAt?: string | null
}

export interface CustomerProgressResponseDto {
  merchantId: string
  customerUniversalId: string
  campaigns: CampaignProgressDto[]
}

export interface CampaignProgressDto {
  campaignReference: string
  campaignName: string
  endDate?: string | null
  purchaseCount: number
  cumulativeSpend: number
  lastPurchaseAt?: string | null
  rewards: RewardProgressDto[]
}

export interface RewardProgressDto {
  rewardReference: string
  name: string
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  /** What `current` and `target` count: PURCHASES, SPEND (₦), DAYS, or NONE when the rule has no measurable progress */
  unit: string
  current?: number | null
  target?: number | null
  /** BY_FREQUENCY: when the current window ends */
  windowEndsAt?: string | null
  /** Times this customer has won this reward (not reversed) */
  timesEarned: number
  maxPerCustomer?: number | null
  /** True when the customer cannot win this reward again (per-customer cap reached, or first-purchase reward after the first purchase) */
  completed: boolean
}

export interface CustomerRewardHistoryResponseDto {
  merchantId: string
  customerUniversalId: string
  total: number
  limit: number
  offset: number
  items: CustomerRewardHistoryItemDto[]
}

export interface CustomerRewardHistoryItemDto {
  issuanceReference: string
  transactionRef: string
  campaignReference: string
  campaignName: string
  rewardReference?: string | null
  rewardName?: string | null
  ruleType: "FIRST_TIME_CUSTOMERS" | "BY_FREQUENCY" | "BY_VALUE" | "DURATION_OF_PATRONAGE" | "REWARD_REFERRAL" | "REWARD_PER_PURCHASE" | "EVENT" | "BEHAVIOR_GAMIFICATION" | "REACTIVATION_DORMANCY" | "INACTIVITY_DEAD_TIME"
  prizeType: "POINTS" | "COUPON" | "GIFT" | "RAFFLE_DRAW"
  points: number
  transactionAmount: number
  status: "MINTED" | "REVERSED" | "EXPIRED"
  couponCode?: string | null
  couponExpiresAt?: string | null
  giftDescription?: string | null
  raffleTickets?: number | null
  raffleWinner?: boolean | null
  delivery: PrizeDeliveryDto
  issuedAt: string
  reversedAt?: string | null
}

export interface PrizeDeliveryDto {
  /** AUTOMATIC (points, credited by numoni), PENDING (the merchant still has to deliver), FULFILLED, DRAW_PENDING / NOT_WON (raffle), EXPIRED (coupon lapsed) or CANCELLED (reward reversed) */
  state: string
  fulfilledAt?: string | null
  fulfilledBy?: string | null
}

export interface WebhookConfigResponseDto {
  /** False when no URL is set (the other fields are then null) */
  configured: boolean
  merchantId?: string
  url?: string | null
  enabled?: boolean | null
  /** Start of the current secret, to tell secrets apart */
  secretHint?: string | null
  /** The full signing secret. Only in the response that created or rotated it; store it now, it is never shown again */
  secret?: string
  /** Until then, deliveries carry a second v1 signature made with the previous secret */
  previousSecretExpiresAt?: string | null
  secretRotatedAt?: string | null
  /** Event types sent to this webhook */
  eventTypes?: string[]
  /** True when every event type is sent (no filter) */
  allEventTypes?: boolean
  /** Hosts allowed as per-request callbackUrl */
  callbackDomains?: string[]
  availableEventTypes?: string[]
  createdAt?: string | null
  updatedAt?: string | null
}

export interface SetWebhookDto {
  /** false pauses deliveries: events are kept (HELD) and sent when set back to true */
  enabled?: boolean
  /** Event types to send. Empty list = all. Other types are only recorded for GET /events. */
  eventTypes?: ("reward.issued" | "reward.reversed" | "prize.won" | "prize.fulfilled" | "budget.low" | "campaign.approved" | "campaign.rejected" | "campaign.completed" | "customer.unlinked" | "webhook.test")[]
  /** Hosts allowed as per-request callbackUrl: exact (api.example.com) or any subdomain (*.example.com). At most 20. Replaces the list. */
  callbackDomains?: string[]
  /** HTTPS endpoint that receives every event */
  url: string
}

export interface UpdateWebhookDto {
  /** false pauses deliveries: events are kept (HELD) and sent when set back to true */
  enabled?: boolean
  /** Event types to send. Empty list = all. Other types are only recorded for GET /events. */
  eventTypes?: ("reward.issued" | "reward.reversed" | "prize.won" | "prize.fulfilled" | "budget.low" | "campaign.approved" | "campaign.rejected" | "campaign.completed" | "customer.unlinked" | "webhook.test")[]
  /** Hosts allowed as per-request callbackUrl: exact (api.example.com) or any subdomain (*.example.com). At most 20. Replaces the list. */
  callbackDomains?: string[]
}

export interface WebhookDeletedResponseDto {
  merchantId: string
  /** False when no webhook was set */
  deleted: boolean
}

export interface WebhookEventQueuedResponseDto {
  /** Null when the merchant has no webhook (nothing queued) */
  eventId?: string | null
  queued: boolean
}

export interface WebhookDeliveriesResponseDto {
  merchantId: string
  total: number
  limit: number
  offset: number
  items: WebhookDeliveryDto[]
}

export interface WebhookDeliveryDto {
  /** Numoni-Event-Id */
  eventId: string
  type: string
  status: "PENDING" | "HELD" | "DELIVERED" | "FAILED" | "RECORDED"
  attempts: number
  lastResponseStatus?: number | null
  lastError?: string | null
  lastAttemptAt?: string | null
  deliveredAt?: string | null
  /** URL of the last attempt (or the callback URL before any attempt) */
  targetUrl?: string | null
  /** Per-request callback URL this event goes to instead of the webhook URL */
  callbackUrl?: string | null
  createdAt: string
  /** The exact JSON body sent (detail and resend responses only) */
  payload?: Record<string, unknown>
}
