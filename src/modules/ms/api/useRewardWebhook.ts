import * as R from '@/lib/api/numoni/rewards.api'
import { numoniKeys } from '@/lib/api/numoni/query-keys'
import type { RewardListEventsParams, RewardListWebhookDeliveriesParams, SetWebhookDto, UpdateWebhookDto } from '@/lib/api/numoni/types/rewards'
import { useMsAction, useMsQuery } from './ms-hooks'

/*
 * The merchant's reward webhook (`/rewards/webhook/*`) and event feed
 * (`/rewards/events`). A signing secret comes back only from the first PUT and
 * from rotate — read it from the mutation result and show it once.
 */

const K = numoniKeys.rewards
const all = [K.getWebhook(), [...K.all, 'listWebhookDeliveries']]

export const useWebhook = () => useMsQuery(K.getWebhook(), () => R.getWebhook(), { optIn: 'rewards' })
export const useWebhookDeliveries = (p: RewardListWebhookDeliveriesParams = {}) => useMsQuery(K.listWebhookDeliveries(p), () => R.listWebhookDeliveries(p))
export const useWebhookDelivery = (eventId: string | null) =>
  useMsQuery(K.getWebhookDelivery(eventId ?? ''), () => R.getWebhookDelivery(eventId!), { enabled: !!eventId })
export const useRewardEvents = (p: RewardListEventsParams = {}) => useMsQuery(K.listEvents(p), () => R.listEvents(p))

export const useSetWebhook = () =>
  useMsAction((body: SetWebhookDto) => R.setWebhook(body), { success: 'Webhook saved', error: 'Couldn’t save the webhook', invalidate: all, optIn: 'rewards' })
export const useUpdateWebhook = () =>
  useMsAction((body: UpdateWebhookDto) => R.updateWebhook(body), { success: 'Webhook updated', error: 'Couldn’t update the webhook', invalidate: all })
export const useDeleteWebhook = () =>
  useMsAction(() => R.deleteWebhook(), { success: 'Webhook removed', error: 'Couldn’t remove the webhook', invalidate: all })
export const useRotateWebhookSecret = () =>
  useMsAction(() => R.rotateWebhookSecret(), { success: 'New signing secret issued', error: 'Couldn’t rotate the secret', invalidate: all })
export const useTestWebhook = () =>
  useMsAction(() => R.testWebhook(), { success: (r) => (r.eventId ? 'Test event queued' : 'No webhook set — nothing sent'), error: 'Couldn’t send the test event', invalidate: all })
export const useResendWebhookDelivery = () =>
  useMsAction((eventId: string) => R.resendWebhookDelivery(eventId), { success: 'Event queued again', error: 'Couldn’t resend the event', invalidate: all })
