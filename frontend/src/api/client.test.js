import assert from 'node:assert/strict'
import test from 'node:test'
import { apiRequest } from './client.js'

function stubFetch(t) {
  return t.mock.method(globalThis, 'fetch', async () =>
    new Response('{}', {
      status: 200,
      headers: { 'content-type': 'application/json' },
    }),
  )
}

test('omits browser credentials by default', async (t) => {
  const fetchMock = stubFetch(t)

  await apiRequest('/health/live')

  assert.equal(fetchMock.mock.calls[0].arguments[1].credentials, 'omit')
})

test('allows cookie credentials when explicitly requested', async (t) => {
  const fetchMock = stubFetch(t)

  await apiRequest('/auth/refresh', { credentials: 'include' })

  assert.equal(fetchMock.mock.calls[0].arguments[1].credentials, 'include')
})

test('ignores an unsupported credentials override', async (t) => {
  const fetchMock = stubFetch(t)

  await apiRequest('/health/live', { credentials: 'same-origin' })

  assert.equal(fetchMock.mock.calls[0].arguments[1].credentials, 'omit')
})
