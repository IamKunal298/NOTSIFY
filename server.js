const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const INDEX_FILE = path.join(__dirname, 'public', 'index.html');

/**
 * Send a JSON response with proper headers.
 * @param {http.ServerResponse} res
 * @param {number} statusCode
 * @param {Record<string, unknown>} payload
 */
function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

/**
 * Resolve and validate the port number from environment or default.
 * @param {string | undefined} rawPort
 * @returns {number}
 */
function resolvePort(rawPort) {
  if (!rawPort) return 3000;
  const parsed = Number(rawPort);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 65535) {
    return 3000;
  }
  return parsed;
}

/**
 * Create the NOTSIFY HTTP server without immediately binding a port.
 * @returns {http.Server}
 */
function createServer() {
  return http.createServer((req, res) => {
    const method = req.method || 'GET';
    if (method !== 'GET' && method !== 'HEAD') {
      sendJson(res, 405, { error: 'Method not allowed' });
      return;
    }

    const url = new URL(req.url || '/', 'http://localhost');

    if (url.pathname === '/health') {
      sendJson(res, 200, { status: 'ok', app: 'notsify' });
      return;
    }

    if (url.pathname === '/' || url.pathname === '/index.html') {
      fs.readFile(INDEX_FILE, 'utf8', (err, html) => {
        if (err) {
          sendJson(res, 500, { error: 'Unable to load application page' });
          return;
        }
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': Buffer.byteLength(html)
        });
        res.end(method === 'HEAD' ? undefined : html);
      });
      return;
    }

    sendJson(res, 404, { error: 'Not found' });
  });
}

if (require.main === module) {
  const port = resolvePort(process.env.PORT);
  const server = createServer();
  server.listen(port, () => {
    console.log(`NOTSIFY server running at http://localhost:${port}`);
  });
}

module.exports = { createServer, resolvePort };
