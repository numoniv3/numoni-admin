import { isAxiosError } from 'axios'

/**
 * A failed call's message for a toast or error screen: the Gateway's own
 * (`ApiErrorDto.message`, which can be a list of validation errors) when it
 * sent one, else the error's.
 */
/** The service's machine-readable `errorCode` (e.g. `PENDING_APPROVAL`), when the response carries one. */
export function apiErrorCode(error: unknown): string | undefined {
  const data: unknown = isAxiosError(error) ? error.response?.data : undefined
  if (!data || typeof data !== 'object') return undefined
  const { errorCode, code } = data as { errorCode?: unknown; code?: unknown }
  return typeof errorCode === 'string' ? errorCode : typeof code === 'string' ? code : undefined
}

/**
 * Copy the backend asked us to show for these codes (Frontend update,
 * December 2026). Codes not listed show the API's own message, which is
 * written for end users.
 */
const FRIENDLY: Record<string, string> = {
  PENDING_APPROVAL: 'This budget is waiting for nuMoni approval.',
  NOT_PENDING_APPROVAL: 'Already decided — refresh to see the result.',
  CANNOT_CANCEL: 'Only draft or scheduled campaigns can be cancelled — stop running ones instead.',
  WALLET_UNAVAILABLE: 'Balance is temporarily unavailable.',
  COUPON_NOT_FOUND: 'No such coupon.',
  LINK_NOT_FOUND: 'This app is no longer linked.',
}

export function apiErrorMessage(error: unknown): string {
  const code = apiErrorCode(error)
  if (code && FRIENDLY[code]) return FRIENDLY[code]
  const message: unknown = isAxiosError(error) ? error.response?.data?.message : undefined
  if (Array.isArray(message)) return message.join('. ')
  if (typeof message === 'string' && message) return message
  if (isAxiosError(error) && !error.response) return 'No connection — check your network and try again'
  return error instanceof Error && error.message ? error.message : 'Something went wrong — try again'
}
