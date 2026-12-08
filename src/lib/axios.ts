import axios, { isAxiosError } from 'axios'
import { authClient } from '@/lib/auth/client'
import { API_URL } from '@/lib/config'
import { getAccessToken, useSession } from '@/store/use-session-store'

/**
 * The one HTTP client every `*.api.ts` function goes through for endpoints that
 * aren't mocked — see `API_MODE` in `src/lib/config.ts`.
 */
export const axiosClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// The session token is held in memory by the session store (its durable copy
// is an httpOnly cookie the browser can't read) — never in localStorage.
axiosClient.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// A 401 from one service doesn't prove the session is spent — some services
// reject tokens the rest accept. Re-check it (`GET /journey/me` through the
// session route) and sign out only when that fails too, so the app's gate
// shows its sign-in screen. Concurrent 401s share one check.
let checking: Promise<void> | null = null

function recheckSession(): void {
  checking ??= authClient.session()
    .then((res) => { if (!res.user) return useSession.getState().signOut() })
    .catch(() => undefined)
    .finally(() => { checking = null })
}

axiosClient.interceptors.response.use(undefined, (error: unknown) => {
  if (isAxiosError(error) && error.response?.status === 401 && getAccessToken()) recheckSession()
  return Promise.reject(error)
})
