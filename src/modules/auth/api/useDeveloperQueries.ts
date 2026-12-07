import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { toast } from 'sonner'
import {
  addIp, getDeveloper, getIpWhitelist, getNotificationChannel, listOAuthClients, listOAuthScopes, probeNotificationUrl, removeIp, replaceIpWhitelist,
  rotateNotifications, rotateOAuthClient, setDeliveryUrl,
} from '@/lib/api/numoni/developer.api'
import { apiErrorMessage } from '@/lib/api/numoni/errors'
import { numoniKeys } from '@/lib/api/numoni/query-keys'
import type { ReplaceIpAllowlistDto, RotateOAuthClientDto } from '@/lib/api/numoni/types/developer'
import { useUniversalId } from './useAccountQueries'

/*
 * Fintech Developer section. One read feeds every panel; each write refetches
 * it so the panels stay in step. Secrets come back only in the rotate results —
 * show them once and let them go.
 */

/** `GET /fintech/developer` — 403 for anyone who isn't a Fintech (or its sub-admin). */
export function useDeveloperQuery() {
  const id = useUniversalId()
  return useQuery({ queryKey: numoniKeys.account.developer(id), queryFn: () => getDeveloper(id), retry: false })
}

/** Scopes a client may hold — for the rotate form. */
export const useOAuthScopesQuery = () => useQuery({ queryKey: numoniKeys.account.oauthScopes(), queryFn: listOAuthScopes, staleTime: Infinity })

/** Owner only (403 for a sub-admin); the aggregate already carries the list. */
export function useOAuthClientsQuery(universalId: string | null) {
  return useQuery({ queryKey: numoniKeys.account.oauthClients(universalId ?? ''), queryFn: () => listOAuthClients(universalId!), enabled: !!universalId, retry: false })
}

export function useIpWhitelistQuery(enabled = true) {
  const id = useUniversalId()
  return useQuery({ queryKey: numoniKeys.account.ipWhitelist(id), queryFn: getIpWhitelist, enabled, retry: false })
}

export function useNotificationChannelQuery(enabled = true) {
  const id = useUniversalId()
  return useQuery({ queryKey: numoniKeys.account.notifications(id), queryFn: getNotificationChannel, enabled, retry: false })
}

/** Public check that the notification URL answers. */
export const useProbeNotificationUrl = () =>
  useMutation({
    mutationFn: (pathToken: string) => probeNotificationUrl(pathToken),
    onSuccess: (r) => (r.active ? toast.success('Notification URL is live') : toast.error('Notification URL isn’t active', { description: r.status ?? undefined })),
    onError: (e) => toast.error('Couldn’t reach the notification URL', { description: apiErrorMessage(e) }),
  })

function useDeveloperWrite<A, R>(fn: (args: A) => Promise<R>, error: string, success?: string, describe: (e: unknown) => string = apiErrorMessage) {
  const id = useUniversalId()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: () => {
      if (success) toast.success(success)
      for (const key of [numoniKeys.account.developer(id), numoniKeys.account.oauthClients(id), numoniKeys.account.ipWhitelist(id), numoniKeys.account.notifications(id)]) {
        void queryClient.invalidateQueries({ queryKey: key })
      }
    },
    onError: (e) => toast.error(error, { description: describe(e) }),
  })
}

/** Owner only: pass the Fintech's own id (`developer.merchantId`). */
export const useRotateOAuthClient = () =>
  useDeveloperWrite(({ universalId, ...body }: RotateOAuthClientDto & { universalId: string }) => rotateOAuthClient(universalId, body), 'Couldn’t issue a new client secret')

export const useAddIp = () => useDeveloperWrite((ip: string) => addIp(ip), 'Couldn’t add that address', 'Address added')
const notListed = (e: unknown) => (isAxiosError(e) && e.response?.status === 404 ? 'That address is not on the list.' : apiErrorMessage(e))
export const useRemoveIp = () => useDeveloperWrite((ip: string) => removeIp(ip), 'Couldn’t remove that address', 'Address removed', notListed)
export const useReplaceIpWhitelist = () => useDeveloperWrite((body: ReplaceIpAllowlistDto) => replaceIpWhitelist(body), 'Couldn’t update the allowlist', 'Allowlist updated')
export const useSetDeliveryUrl = () =>
  useDeveloperWrite((url: string | null) => setDeliveryUrl(url), 'Couldn’t save the callback address', 'Callback address saved')
export const useRotateNotifications = () => useDeveloperWrite(() => rotateNotifications(), 'Couldn’t rotate the notification URL')
