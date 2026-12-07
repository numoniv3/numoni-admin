import * as F from '@/lib/api/numoni/fintech.api'
import { numoniKeys } from '@/lib/api/numoni/query-keys'
import type {
  CreateFintechConsumerDto, FintechListCampaignsParams, FintechListCustomersParams, FintechRewardHistoryParams, FintechWalletTransactionsParams,
  IssueFintechPointsDto, UpdateMembershipStatusDto,
} from '@/lib/api/numoni/types/fintech'
import { useMsAction, useMsQuery } from './ms-hooks'

/*
 * The Fintech dashboard's customers, consumers and reward history
 * (`/fintech/*`). Writes refetch everything under `fintech`.
 */

const K = numoniKeys.fintech
const all = [K.all]

export const useFintechCustomers = (params: FintechListCustomersParams) => useMsQuery(K.customers(params), () => F.listCustomers(params))
export const useFintechCustomer = (universalId: string | null, appId: string) =>
  useMsQuery(K.customer(universalId ?? '', appId), () => F.getCustomer(universalId!, appId), { enabled: !!universalId && !!appId })
export const useFintechConsumer = (universalId: string | null, appId: string) =>
  useMsQuery(K.consumer(universalId ?? '', appId), () => F.getConsumer(universalId!, appId), { enabled: !!universalId && !!appId })
export const useConsumerKyc = (universalId: string | null) => useMsQuery(K.consumerKyc(universalId ?? ''), () => F.getConsumerKyc(universalId!), { enabled: !!universalId })
export const useConsumerWallet = (universalId: string | null) => useMsQuery(K.consumerWallet(universalId ?? ''), () => F.getConsumerWallet(universalId!), { enabled: !!universalId })
export const useConsumerWalletTransactions = (universalId: string | null, params: FintechWalletTransactionsParams = {}) =>
  useMsQuery(K.consumerWalletTransactions(universalId ?? '', params), () => F.listConsumerWalletTransactions(universalId!, params), { enabled: !!universalId })
export const useFintechCampaigns = (params: FintechListCampaignsParams = {}) => useMsQuery(K.campaigns(params), () => F.listCampaigns(params))
export const useFintechRewardEvents = (params: FintechRewardHistoryParams, enabled = true) => useMsQuery(K.rewardEvents(params), () => F.listRewardEvents(params), { enabled })
export const useFintechIssuances = (params: FintechRewardHistoryParams, enabled = true) => useMsQuery(K.issuances(params), () => F.listIssuances(params), { enabled })

export const useUpdateMembership = () =>
  useMsAction(({ universalId, appId, status }: UpdateMembershipStatusDto & { universalId: string; appId: string }) => F.updateMembershipStatus(universalId, appId, { status }), {
    success: (m) => (m.status === 'ACTIVE' ? 'Membership re-activated' : m.status === 'SUSPENDED' ? 'Membership suspended' : 'Membership closed'),
    error: 'Couldn’t update the membership',
    invalidate: all,
  })

export const useCreateConsumer = () =>
  useMsAction((body: CreateFintechConsumerDto) => F.createConsumer(body), { success: 'Customer added', error: 'Couldn’t add the customer', invalidate: all })

export const useIssuePoints = () =>
  useMsAction((body: IssueFintechPointsDto) => F.issuePoints(body), {
    success: (r) => (r.totalPointsAwarded > 0 ? `${r.totalPointsAwarded.toLocaleString()} points awarded` : 'No campaign matched this purchase'),
    error: 'Couldn’t issue points',
    invalidate: all,
  })
