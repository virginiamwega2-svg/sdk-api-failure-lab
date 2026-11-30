const {
  AgentApiError,
  AgentTimeoutError,
  AgentNetworkError,
} = require('./errors')

async function request(url, { timeoutMs = 2000 } = {}) {
  const controller = new AbortController()

  let timedOut = false

  const timeout = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)

  try {
    let response

    try {
      response = await fetch(url, {
        signal: controller.signal,
      })
    } catch (error) {
      if (timedOut) {
        throw new AgentTimeoutError(timeoutMs)
      }

      throw new AgentNetworkError(error)
    }

    const contentType = response.headers.get('content-type') || ''
    let rawBody

    try {
      rawBody = await response.text()
    } catch (error) {
      if (timedOut) {
        throw new AgentTimeoutError(timeoutMs)
      }

      throw error
    }

    let body

    if (rawBody.length > 0) {
      if (contentType.includes('application/json')) {
        try {
          body = JSON.parse(rawBody)
        } catch {
          body = rawBody
        }
      } else {
        body = rawBody
      }
    }

    if (!response.ok) {
      const errorDetails = body?.error || {}

      throw new AgentApiError({
        message: errorDetails.message ||
          `Request failed with HTTP ${response.status}`,
        status: response.status,
        code: errorDetails.code,
        body,
      })
    }

    if (typeof body === 'undefined') {
      return null
    }

    if (typeof body === 'string' && contentType.includes('application/json')) {
      throw new Error('Successful response contained malformed JSON')
    }

    return body
  } finally {
    clearTimeout(timeout)
  }
}

module.exports = { request }

