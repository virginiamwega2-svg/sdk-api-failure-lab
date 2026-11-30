import { describe, it, expect, afterEach } from 'vitest'
const { createMockServer } = require('../src/mock-server')
const { request } = require('../src/client')
const { AgentTimeoutError } = require('../src/errors')

describe('SDK timeout handling', () => {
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

  it('throws AgentTimeoutError when the request exceeds its timeout', async () => {
    server = createMockServer()

    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve)
    })

    baseUrl = `http://127.0.0.1:${server.address().port}`

    await expect(
      request(`${baseUrl}/timeout`, { timeoutMs: 100 })
    ).rejects.toBeInstanceOf(AgentTimeoutError)
  })
  it('throws AgentTimeoutError when reading a response body exceeds the timeout', async () => {
    server = createMockServer()

    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve)
    })

    baseUrl = `http://127.0.0.1:${server.address().port}`

    await expect(
      request(`${baseUrl}/slow-body`, { timeoutMs: 100 })
    ).rejects.toBeInstanceOf(AgentTimeoutError)
  })
})

