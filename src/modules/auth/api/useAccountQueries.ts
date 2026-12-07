import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { createSubAdmin, getAccountProfiles, getMyPolicy, updateBusinessProfile, updateUserProfile } from '@/lib/api/numoni/account.api'
import {
  createApiKey, getSubAdminPermissions, listApiKeyAudit, listApiKeys, revokeApiKey, rotateApiKey, setSubAdminPermissions, updateApiKey,
} from '@/lib/api/numoni/api-keys.api'
import { listLinkedApps, unlinkApp } from '@/lib/api/numoni/consumer.api'
import { apiErrorMessage } from '@/lib/api/numoni/errors'
import { numoniKeys } from '@/lib/api/numoni/query-keys'
import type { AccountProfiles, BusinessProfile, SubAdminInput, UserProfile } from '@/lib/api/numoni/types/account'
import type { CreateApiKeyDto, UpdateApiKeyDto } from '@/lib/api/numoni/types/api-keys'
import { useSession } from '@/store/use-session-store'

/*
 * The signed-in account's own records — profiles, API keys, team and linked apps — shared
 * by every console and phone app. Each hook resolves the account from the
 * session, so it must render inside an app's auth gate.
 */

const K = numoniKeys.account

/** The signed-in account's universalId (the auth gates guarantee one). */
export function useUniversalId(): string {
  const id = useSession((s) => s.user?.universalId)
  if (!id) throw new Error('No signed-in account')
  return id
}

export function useAccountProfilesQuery() {
  const id = useUniversalId()
  return useSuspenseQuery({ queryKey: K.profiles(id), queryFn: () => getAccountProfiles(id) })
}

/** Writes the saved side back into the cached `GET /profiles/{id}`. */
function useProfileCache() {
  const queryClient = useQueryClient()
  const id = useUniversalId()
  return (patch: Partial<AccountProfiles>) =>
    queryClient.setQueryData<AccountProfiles>(K.profiles(id), (old) => ({ user: null, business: null, ...old, ...patch }))
}

export function useUpdateUserProfile(opts: { silent?: boolean } = {}) {
  const id = useUniversalId()
  const cache = useProfileCache()
  return useMutation({
    mutationFn: (patch: UserProfile) => updateUserProfile(id, patch),
    onSuccess: (user, patch) => {
      cache({ user: { ...patch, ...user } })
      if (!opts.silent) toast.success('Profile updated')
    },
    onError: (e) => toast.error('Couldn’t save your profile', { description: apiErrorMessage(e) }),
  })
}

export function useUpdateBusinessProfile() {
  const id = useUniversalId()
  const cache = useProfileCache()
  return useMutation({
    mutationFn: (patch: BusinessProfile) => updateBusinessProfile(id, patch),
    onSuccess: (business) => {
      cache({ business })
      toast.success('Profile saved')
    },
    onError: (e) => toast.error('Couldn’t save the profile', { description: apiErrorMessage(e) }),
  })
}

/** The limits and permissions every service enforces for the signed-in account. */
export function useMyPolicyQuery() {
  const id = useUniversalId()
  return useSuspenseQuery({ queryKey: K.policy(id), queryFn: () => getMyPolicy(id) })
}

// ── API keys (fintech merchants, Tier 2+) ────────────────────────────────────
// Plain queries, not suspense: accounts that may not hold keys get a 403
// whose message is written for them — the screen shows it as is.

export function useApiKeysQuery() {
  const id = useUniversalId()
  return useQuery({ queryKey: K.apiKeys(id), queryFn: listApiKeys, retry: false })
}

export function useApiKeyAuditQuery(enabled = true) {
  const id = useUniversalId()
  return useQuery({ queryKey: K.apiKeyAudit(id), queryFn: () => listApiKeyAudit(50), enabled, retry: false })
}

function useApiKeysRefresh() {
  const id = useUniversalId()
  const queryClient = useQueryClient()
  return () => {
    void queryClient.invalidateQueries({ queryKey: K.apiKeys(id) })
    void queryClient.invalidateQueries({ queryKey: K.apiKeyAudit(id) })
  }
}

/** The full key is only in `data.key` — show it once; never store it. */
export function useCreateApiKey() {
  const refresh = useApiKeysRefresh()
  return useMutation({
    mutationFn: (body: CreateApiKeyDto) => createApiKey(body),
    onSuccess: refresh,
    onError: (e) => toast.error('Couldn’t create the key', { description: apiErrorMessage(e) }),
  })
}

export function useUpdateApiKey() {
  const refresh = useApiKeysRefresh()
  return useMutation({
    mutationFn: ({ reference, body }: { reference: string; body: UpdateApiKeyDto }) => updateApiKey(reference, body),
    onSuccess: () => { refresh(); toast.success('Key updated') },
    onError: (e) => toast.error('Couldn’t update the key', { description: apiErrorMessage(e) }),
  })
}

export function useRevokeApiKey() {
  const refresh = useApiKeysRefresh()
  return useMutation({
    mutationFn: (reference: string) => revokeApiKey(reference),
    onSuccess: () => { refresh(); toast.success('Key revoked', { description: 'It stops working within about a minute.' }) },
    onError: (e) => toast.error('Couldn’t revoke the key', { description: apiErrorMessage(e) }),
  })
}

/** The replacement key is only in `data.key` — show it once. */
export function useRotateApiKey() {
  const refresh = useApiKeysRefresh()
  return useMutation({
    mutationFn: (reference: string) => rotateApiKey(reference),
    onSuccess: refresh,
    onError: (e) => toast.error('Couldn’t rotate the key', { description: apiErrorMessage(e) }),
  })
}

/** A sub-admin's permissions (only their owner may read or change them). */
export function useSubAdminPermissionsQuery(universalId: string | null) {
  return useQuery({ queryKey: K.subAdminPermissions(universalId ?? ''), queryFn: () => getSubAdminPermissions(universalId!), enabled: !!universalId })
}

export function useSetSubAdminPermissions() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ universalId, permissions }: { universalId: string; permissions: string[] }) => setSubAdminPermissions(universalId, permissions),
    onSuccess: (p) => {
      queryClient.setQueryData(K.subAdminPermissions(p.universalId), p)
      toast.success('Permissions saved')
    },
    onError: (e) => toast.error('Couldn’t save the permissions', { description: apiErrorMessage(e) }),
  })
}

/** Invites a team member as a sub-admin of the signed-in account. */
export function useCreateSubAdmin() {
  const id = useUniversalId()
  return useMutation({
    mutationFn: (input: SubAdminInput) => createSubAdmin(id, input),
    onError: (e) => toast.error('Couldn’t send the invite', { description: apiErrorMessage(e) }),
  })
}

// ── linked apps (customers) ──────────────────────────────────────────────────

/** Businesses that linked the customer's account to earn rewards. */
export const useLinkedAppsQuery = () => useQuery({ queryKey: numoniKeys.consumer.linkedApps(), queryFn: listLinkedApps })

/** Stops new rewards from that business; points already earned stay. */
export function useUnlinkApp() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ merchantUniversalId }: { merchantUniversalId: string; businessName: string }) => unlinkApp(merchantUniversalId),
    onSuccess: (_, { businessName }) => {
      void queryClient.invalidateQueries({ queryKey: numoniKeys.consumer.linkedApps() })
      toast.success(`${businessName} unlinked`, { description: 'Points you already earned stay in your wallet.' })
    },
    onError: (e) => {
      void queryClient.invalidateQueries({ queryKey: numoniKeys.consumer.linkedApps() })
      toast.error('Couldn’t unlink the app', { description: apiErrorMessage(e) })
    },
  })
}
