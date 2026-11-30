class AgentApiError extends Error {
  constructor({
    message,
    status,
    code,
    body,
  }) {
    super(message)

    this.name = 'AgentApiError'
    this.status = status
    this.code = code
    this.body = body
  }
}

class AgentTimeoutError extends Error {
  constructor(timeoutMs) {
    super(`Request timed out after ${timeoutMs}ms`)

    this.name = 'AgentTimeoutError'
    this.timeoutMs = timeoutMs
  }
}

class AgentNetworkError extends Error {
  constructor(cause) {
    super('Network request failed', { cause })

    this.name = 'AgentNetworkError'
  }
}

module.exports = {
  AgentApiError,
  AgentTimeoutError,
  AgentNetworkError,
}