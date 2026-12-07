import http from 'node:http';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createSimulation } from './src/simulation.js';

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8']
};
const codes = new Set(['invalid_account','invalid_site','invalid_domain','invalid_database','invalid_username',
  'account_exists','domain_exists','database_exists','account_not_found','site_not_found']);
const token = () => randomBytes(32).toString('hex');
const headers = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer'
};
function json(res, status, obj) {
  res.writeHead(status, {...headers, 'Content-Type': 'application/json; charset=utf-8'});
  res.end(JSON.stringify(obj));
}
function isToken(actual, expected) {
  if (typeof actual !== 'string' || !/^[a-f0-9]{64}$/.test(actual)) return false;
  return timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}
async function readJson(req) {
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) throw new Error('bad_content_type');
  let bytes = 0; const chunks = [];
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 16384) throw new Error('body_too_large');
    chunks.push(chunk);
  }
  const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid_body');
  return data;
}
export function createLocalServer() {
  const sim = createSimulation();
  const csrf = token();
  const server = http.createServer(async (req, res) => {
    try {
      const addr = server.address();
      const host = `127.0.0.1:${addr.port}`;
      if (req.headers.host !== host) return json(res, 403, {error:'invalid_host'});
      const path = new URL(req.url, `http://${host}`).pathname;
      if (req.method === 'GET' && files[path]) {
        const [name, type] = files[path];
        let payload = await readFile(new URL(`./public/${name}`, import.meta.url), 'utf8');
        if (path === '/') payload = payload.replace('__SESSION_TOKEN__', csrf);
        res.writeHead(200, {...headers, 'Content-Type': type}); return res.end(payload);
      }
      if (!path.startsWith('/api/') || !isToken(req.headers['x-session-token'], csrf)) return json(res, 403, {error:'forbidden'});
      if (req.method === 'GET' && path === '/api/state') return json(res, 200, await sim.snapshot());
      if (req.method !== 'POST' || req.headers.origin !== `http://${host}`) return json(res, 403, {error:'forbidden'});
      const input = await readJson(req);
      if (path === '/api/accounts') return json(res, 201, await sim.createAccount(input.name));
      if (path === '/api/sites') return json(res, 201, await sim.createSite(input));
      if (path === '/api/databases') return json(res, 201, await sim.createDatabase(input));
      return json(res, 404, {error:'not_found'});
    } catch (error) {
      const msg = error instanceof Error ? error.message : '';
      if (codes.has(msg) || ['bad_content_type','body_too_large','invalid_body'].includes(msg) || error instanceof SyntaxError)
        return json(res, 400, {error: codes.has(msg) ? msg : 'invalid_request'});
      return json(res, 500, {error:'server_error'});
    }
  });
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const server = createLocalServer();
  server.listen(0, '127.0.0.1', () => {
    const address = server.address();
    process.stdout.write(`Local simulation: http://127.0.0.1:${address.port}/\n`);
    process.stdout.write('Simulation only; state is discarded when this process stops.\n');
  });
}
