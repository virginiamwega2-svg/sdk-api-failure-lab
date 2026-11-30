import { describe, it, expect, afterEach } from 'vitest'
const { createMockServer } = require('../src/mock-server')
const { request } = require('../src/client')
const { AgentNetworkError } = require('../src/errors')
const { AgentApiError } = require('../src/errors')

describe('SDK API error handling', () => {
  let server
  let baseUrl

  afterEach(async () => {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error)
          else resolve()
        })
      })
      server = null
    }
  })

  async function startServer() {
    server = createMockServer()

    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve)
    })

    baseUrl = `http://127.0.0.1:${server.address().port}`
  }

  it('parses structured JSON API errors', async () => {
    await startServer()

    await expect(request(`${baseUrl}/json-error`))
      .rejects.toMatchObject({
        name: 'AgentApiError',
        status: 400,
        code: 'INVALID_REQUEST',
        message: 'The request was invalid',
      })
  })

  it('handles HTML error responses without throwing JSON parsing errors', async () => {
    await startServer()

    await expect(request(`${baseUrl}/html-502`))
      .rejects.toMatchObject({
        name: 'AgentApiError',
        status: 502,
        message: 'Request failed with HTTP 502',
        body: expect.stringContaining('502 Bad Gateway'),
      })
  })

  it('handles empty error responses', async () => {
    await startServer()

    await expect(request(`${baseUrl}/empty-error`))
      .rejects.toMatchObject({
        name: 'AgentApiError',
        status: 500,
        message: 'Request failed with HTTP 500',
      })
  })

  it('preserves malformed JSON error bodies without crashing', async () => {
    await startServer()

    await expect(request(`${baseUrl}/malformed-json`))
      .rejects.toMatchObject({
        name: 'AgentApiError',
        status: 500,
        body: '{"error": ',
      })
  })
  it('throws AgentNetworkError when the server is unreachable', async () => {
    await expect(
      request('http://127.0.0.1:1')
    ).rejects.toBeInstanceOf(AgentNetworkError)
  })
})
