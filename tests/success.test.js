import { describe, it, expect, afterEach } from 'vitest'
const { createMockServer } = require('../src/mock-server')
const { request } = require('../src/client')

describe('SDK successful requests', () => {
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

  it('returns parsed JSON from a successful API response', async () => {
    server = createMockServer()

    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve)
    })

    const address = server.address()
    baseUrl = `http://127.0.0.1:${address.port}`

    const result = await request(`${baseUrl}/success`)

    expect(result).toEqual({
      success: true,
      message: 'Request completed successfully',
    })
  })
})