const apiBaseUrl = import.meta.env?.VITE_API_BASE_URL || '/api/v1'

export class ApiError extends Error {
  constructor(status, payload) {
    super(payload?.message || 'The request could not be completed.')
    this.name = 'ApiError'
    this.status = status
    this.code = payload?.code || 'HTTP_ERROR'
    this.details = payload?.details
    this.requestId = payload?.requestId
  }
}

export async function apiRequest(path, options = {}) {
  const { body, headers, credentials, ...requestOptions } = options
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...requestOptions,
    credentials: credentials === 'include' ? 'include' : 'omit',
    headers: {
      Accept: 'application/json',
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...headers,
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })

  if (response.status === 204) return undefined

  const payload = response.headers.get('content-type')?.includes('application/json')
    ? await response.json()
    : undefined

  if (!response.ok) throw new ApiError(response.status, payload)
  return payload
}
