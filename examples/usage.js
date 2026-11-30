const { request } = require('../src/client')
const {
  AgentApiError,
  AgentTimeoutError,
  AgentNetworkError,
} = require('../src/errors')

const BASE_URL = 'http://localhost:3000'

async function demonstrateRequest(path, timeoutMs = 2000) {
  console.log(`\nRequest: ${path}`)

  try {
    const result = await request(`${BASE_URL}${path}`, { timeoutMs })
    console.log('Success:', result)
  } catch (error) {
    if (error instanceof AgentApiError) {
      console.error('API error:', error.message)
      console.error('HTTP status:', error.status)
      console.error('Error code:', error.code)
      console.error('Response body:', error.body)
    } else if (error instanceof AgentTimeoutError) {
      console.error('Timeout:', error.message)
    } else if (error instanceof AgentNetworkError) {
      console.error('Network failure:', error.message)
    } else {
      console.error('Unexpected error:', error)
    }
  }
}

async function main() {
  await demonstrateRequest('/success')
  await demonstrateRequest('/json-error')
  await demonstrateRequest('/html-502')
  await demonstrateRequest('/timeout', 100)
}

main()
