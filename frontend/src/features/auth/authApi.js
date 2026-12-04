// INTEGRATION BOUNDARY: every call to the Identity API lives here.
// The endpoints are the proposed ones in SYSTEM_DESIGN.md §13.6. The backend does not
// implement them yet, so each call currently fails with a 404 and the UI says so.
// Request/response field names below are assumptions to confirm when Identity ships.

import { ApiError, apiRequest } from '../../api/client.js'

// Product decision: verification links last 15 minutes. SYSTEM_DESIGN.md §13.1 still says 24 hours and needs updating.
export const VERIFICATION_LINK_MINUTES = 15
export const RESET_LINK_MINUTES = 30

export function registerAccount({ fullName, email, password }) {
  return apiRequest('/auth/register', { method: 'POST', body: { fullName, email, password } })
}

export function signIn({ email, password }) {
  // The refresh cookie is HttpOnly, so the request must include credentials.
  // TODO(Identity): keep the returned access token in memory only, never in web storage.
  return apiRequest('/auth/login', {
    method: 'POST',
    credentials: 'include',
    body: { email, password },
  })
}

// ASSUMPTION: the API answers with { url } for the Google consent screen; not in SYSTEM_DESIGN yet.
export function startGoogleSignIn() {
  return apiRequest('/auth/google/start', { method: 'GET' })
}

export function requestVerificationEmail(email) {
  return apiRequest('/auth/email-verification/request', { method: 'POST', body: { email } })
}

export function confirmEmail(token) {
  return apiRequest('/auth/email-verification/confirm', { method: 'POST', body: { token } })
}

export function requestPasswordReset(email) {
  return apiRequest('/auth/password/forgot', { method: 'POST', body: { email } })
}

export function resetPassword({ token, password }) {
  return apiRequest('/auth/password/reset', { method: 'POST', body: { token, password } })
}

const NOT_SAVED = 'Nothing was saved.'

// Turns any failure into a message the page can show and, when the API names fields, field errors.
// `title` is the headline, `detail` the follow-up sentence(s). `kind` lets pages react: 'invalid-credentials' | 'rate-limited' | 'unavailable' | 'network' | 'server'.
export function describeAuthError(error) {
  if (!(error instanceof ApiError)) {
    return {
      kind: 'network',
      title: 'Can’t reach Fixious.',
      detail: 'Check your connection and try again.',
      fieldErrors: {},
    }
  }

  if (error.status === 404 && error.code === 'HTTP_ERROR') {
    return {
      kind: 'unavailable',
      title: 'This isn’t available yet.',
      detail: 'Try again later.',
      fieldErrors: {},
    }
  }

  if (error.status === 429) {
    return {
      kind: 'rate-limited',
      title: 'Too many attempts.',
      detail: 'Wait a few minutes and try again.',
      fieldErrors: {},
    }
  }

  if (error.status === 401) {
    return {
      kind: 'invalid-credentials',
      title: 'Wrong email or password.',
      detail: '',
      fieldErrors: {},
    }
  }

  // ASSUMPTION: validation failures list fields as [{ field, message }].
  const fieldErrors = Array.isArray(error.details)
    ? Object.fromEntries(
        error.details.filter((item) => item?.field && item?.message).map((item) => [item.field, item.message]),
      )
    : {}

  return {
    kind: 'server',
    title: error.status >= 500 ? 'Something went wrong on our end.' : error.message,
    detail: error.status >= 500 ? `Try again in a moment. ${NOT_SAVED}` : '',
    fieldErrors,
  }
}

// For single-use link tokens: 'expired' | 'invalid' | 'retry'.
// ASSUMPTION: the API signals expiry with an error code containing EXPIRED.
export function classifyTokenError(error) {
  if (!(error instanceof ApiError)) return 'retry'
  if (error.status === 404 && error.code === 'HTTP_ERROR') return 'retry'
  if (error.status === 429 || error.status >= 500) return 'retry'
  return /EXPIRED/i.test(error.code) ? 'expired' : 'invalid'
}
