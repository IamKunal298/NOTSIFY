const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');

const { createServer, resolvePort } = require('../server');

async function withServer(fn) {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    await fn(baseUrl);
  } finally {
    server.close();
    await once(server, 'close');
  }
}

test('resolvePort handles valid, missing, and invalid values', () => {
  assert.equal(resolvePort(undefined), 3000);
  assert.equal(resolvePort('8080'), 8080);
  assert.equal(resolvePort('not-a-number'), 3000);
  assert.equal(resolvePort('-5'), 3000);
});

test('GET / serves the NOTSIFY HTML page', async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /text\/html/);
    assert.match(html, /<title>NOTSIFY/);
  });
});

test('GET /health returns ok JSON payload', async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/health`);
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.deepEqual(data, { status: 'ok', app: 'notsify' });
  });
});

test('unknown routes return 404 and unsupported methods return 405', async () => {
  await withServer(async (baseUrl) => {
    const notFound = await fetch(`${baseUrl}/does-not-exist`);
    assert.equal(notFound.status, 404);

    const methodNotAllowed = await fetch(`${baseUrl}/`, { method: 'POST' });
    assert.equal(methodNotAllowed.status, 405);
  });
});
