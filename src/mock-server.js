const http = require('node:http')

function createMockServer() {
  return http.createServer((req, res) => {
    switch (req.url) {
      case '/success':
        res.writeHead(200, {
          'Content-Type': 'application/json',
        })
        res.end(JSON.stringify({
          success: true,
          message: 'Request completed successfully',
        }))
        break

      case '/json-error':
        res.writeHead(400, {
          'Content-Type': 'application/json',
        })
        res.end(JSON.stringify({
          error: {
            code: 'INVALID_REQUEST',
            message: 'The request was invalid',
          },
        }))
        break

      case '/html-502':
        res.writeHead(502, {
          'Content-Type': 'text/html',
        })
        res.end('<html><body><h1>502 Bad Gateway</h1></body></html>')
        break

      case '/empty-error':
        res.writeHead(500)
        res.end()
        break

      case '/malformed-json':
        res.writeHead(500, {
          'Content-Type': 'application/json',
        })
        res.end('{"error": ')
        break

      case '/slow-body': {
        res.writeHead(200, {
          'Content-Type': 'application/json',
        })
        res.write('{"success":')

        const bodyTimer = setTimeout(() => {
          res.end('true}')
        }, 5000)

        res.on('close', () => clearTimeout(bodyTimer))
        break
      }

      case '/timeout':
        setTimeout(() => {
          res.writeHead(200, {
            'Content-Type': 'application/json',
          })
          res.end(JSON.stringify({ success: true }))
        }, 5000)
        break

      default:
        res.writeHead(404, {
          'Content-Type': 'application/json',
        })
        res.end(JSON.stringify({
          error: {
            code: 'NOT_FOUND',
            message: 'Route not found',
          },
        }))
    }
  })
}

if (require.main === module) {
  const server = createMockServer()

  server.listen(3000, () => {
    console.log('Mock API running at http://localhost:3000')
  })
}

module.exports = { createMockServer }
