import * as R from '@/lib/api/numoni/rewards.api'
import { numoniKeys } from '@/lib/api/numoni/query-keys'
import type { RewardListCustomerRewardsParams, RewardListOutstandingPrizesParams } from '@/lib/api/numoni/types/rewards'
import { useMsAction, useMsQuery } from './ms-hooks'

/*
 * Prize delivery and per-customer reward views (Reward MS): coupons, gifts and
 * raffle wins still to hand over, marking them delivered, checking a coupon at
 * the till, reconciling one purchase, and a customer's history and progress.
 */

const K = numoniKeys.rewards

export const useOutstandingPrizes = (p: RewardListOutstandingPrizesParams = {}) =>
  useMsQuery(K.listOutstandingPrizes(p), () => R.listOutstandingPrizes(p), { optIn: 'rewards' })

/** Safe to repeat: `alreadyFulfilled` is true when it had been marked before. */
export const useFulfilPrize = () =>
  useMsAction(({ reference, note }: { reference: string; note?: string }) => R.fulfilPrize(reference, { note }), {
    success: (r) => (r.alreadyFulfilled ? 'Already marked delivered' : 'Prize marked delivered'),
    error: 'Couldn’t mark the prize delivered',
    invalidate: [K.all],
  })

/** Look a coupon code up at checkout — VALID means honour it, then fulfil the issuance. */
export const useCouponLookup = (code: string) =>
  useMsQuery(K.getCoupon(code), () => R.getCoupon(code), { enabled: code.trim().length > 0 })

/** Whether a purchase reached the Reward MS and what it produced. */
export const useTransactionReconciliation = (transactionRef: string) =>
  useMsQuery(K.getTransactionReconciliation(transactionRef), () => R.getTransactionReconciliation(transactionRef), { enabled: transactionRef.trim().length > 0 })

export const useOffers = () => useMsQuery(K.getOffers(), () => R.getOffers(), { optIn: 'rewards' })

export const useCustomerPointsEarned = (customerId: string | null) =>
  useMsQuery(K.getCustomerPointsEarned(customerId ?? ''), () => R.getCustomerPointsEarned(customerId!), { enabled: !!customerId })

export const useCustomerProgress = (customerId: string | null) =>
  useMsQuery(K.getCustomerProgress(customerId ?? ''), () => R.getCustomerProgress(customerId!), { enabled: !!customerId })

export const useCustomerRewards = (customerId: string | null, p: RewardListCustomerRewardsParams = {}) =>
  useMsQuery(K.listCustomerRewards(customerId ?? '', p), () => R.listCustomerRewards(customerId!, p), { enabled: !!customerId })
