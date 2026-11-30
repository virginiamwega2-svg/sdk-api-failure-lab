# SDK API Failure Lab

A practical Node.js project exploring how API clients and SDKs should handle unreliable HTTP responses, network failures, and request timeouts.

## Overview

Not every API failure comes with a clean JSON error message.

A server might return an HTML error page, an empty response, malformed JSON, or no response at all. Without deliberate error handling, these situations can produce confusing exceptions and make debugging difficult for developers.

This project demonstrates how to build a more predictable API client by identifying different failure conditions and converting them into meaningful, developer-friendly errors.

## What This Project Demonstrates

- Handling successful JSON responses.
- Parsing structured JSON API errors.
- Handling HTML error responses without JSON parsing crashes.
- Handling empty HTTP error responses.
- Preserving malformed JSON error bodies.
- Distinguishing network failures from API failures.
- Detecting request timeouts, including timeouts while reading response bodies.
- Using custom error classes for predictable error handling.

## Project Structure

```text
sdk-api-failure-lab/
├── examples/
│   └── usage.js
├── src/
│   ├── client.js
│   ├── errors.js
│   └── mock-server.js
├── tests/
│   ├── error-responses.test.js
│   ├── success.test.js
│   └── timeout.test.js
├── .github/
│   └── workflows/
│       └── test.yml
├── .gitignore
├── package.json
└── README.md
```

## Technologies

- Node.js
- JavaScript
- HTTP and Fetch API
- AbortController
- Vitest
- Node.js built-in HTTP server

## Getting Started

### Requirements

- Node.js 22 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/virginiamwega2-svg/sdk-api-failure-lab.git
cd sdk-api-failure-lab
```

Install dependencies:

```bash
npm install
```

### Start the Mock API Server

```bash
npm run dev
```

The mock server runs at:

`http://localhost:3000`

### Run the Usage Example

Open a second terminal and run:

```bash
node examples/usage.js
```

The example demonstrates successful requests, API errors, and timeout handling.

### Run the Tests

```bash
npm test
```

## Error Handling Design

The client uses three custom error classes.

### 1. AgentApiError

Represents an unsuccessful HTTP response from the API.

It exposes:

- `status` — HTTP status code.
- `code` — API error code, when available.
- `body` — parsed response body or raw response text.

### 2. AgentNetworkError

Represents a network failure, such as an unreachable server.

The original underlying error is preserved through the `cause` property.

### 3. AgentTimeoutError

Represents a request that exceeds its configured timeout.

It exposes `timeoutMs`, allowing developers to identify the configured timeout limit.

## Testing Strategy

The project uses Vitest and a local mock HTTP server to simulate different API conditions.

Current test coverage:

| Test scenario | Result |
|---|---|
| Successful JSON response | Passing |
| Structured JSON API error | Passing |
| HTML error response | Passing |
| Empty error response | Passing |
| Malformed JSON error response | Passing |
| Unreachable server | Passing |
| Request timeout before response headers | Passing |
| Request timeout while reading response body | Passing |

**Current test result: 8 tests passing, 0 failing.**

## Engineering Decisions

- Read response bodies as text before attempting JSON parsing.
- Preserve malformed and non-JSON error responses.
- Separate API errors, network failures, and timeout errors.
- Use custom error classes to make failures easier to identify.
- Use a local mock server to make tests repeatable.
- Avoid external API credentials for the test suite.

## Scope and Limitations

This is an engineering demonstration, not a production-ready SDK.

The current implementation focuses on response parsing, error classification, and timeout handling both before response headers arrive and while reading the response body.

It does not yet establish exhaustive timeout behavior, retry safety, rate-limit handling, or production reliability.

## Key Takeaway

A reliable SDK should do more than send requests and return responses.

It should help developers understand what went wrong, distinguish different failure conditions, and respond to errors predictably.

---

**Built as a practical API and SDK reliability engineering lab.**
