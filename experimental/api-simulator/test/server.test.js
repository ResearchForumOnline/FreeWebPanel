import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createLocalServer } from '../server.js';

async function setup(t) {
  const server = createLocalServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(origin);
  const html = await response.text();
  const token = html.match(/name="session-token" content="([a-f0-9]{64})"/)?.[1];
  assert.ok(token); assert.match(html, /Simulation only/);
  return { origin, token };
}
async function post(origin, token, path, data, extra = {}) {
  return fetch(origin + path, {method:'POST', headers:{'content-type':'application/json','x-session-token':token,origin,...extra},body:JSON.stringify(data)});
}

test('serves local interface and completes a simulated account, website, database flow', async t => {
  const {origin, token} = await setup(t);
  const js = await fetch(origin + '/app.js'); assert.equal(js.status, 200);
  const css = await fetch(origin + '/style.css'); assert.equal(css.status, 200);
  const a = await post(origin, token, '/api/accounts', {name:'example'}); assert.equal(a.status, 201);
  const account = await a.json();
  const s = await post(origin, token, '/api/sites', {accountId:account.id,name:'site',domain:'example.test'}); assert.equal(s.status, 201);
  const site = (await s.json()).site;
  const d = await post(origin, token, '/api/databases', {accountId:account.id,siteId:site.id,name:'db',username:'user'}); assert.equal(d.status, 201);
  const db = await d.json(); assert.equal(db.database.status, 'pending'); assert.equal(db.job.status, 'queued');
  const state = await (await fetch(origin + '/api/state', {headers:{'x-session-token':token}})).json();
  assert.equal(state.accounts.length, 1); assert.equal(state.sites.length, 1); assert.equal(state.databases.length, 1); assert.equal(state.jobs.length, 2);
});

test('rejects missing token, cross-origin mutations and invalid host headers', async t => {
  const {origin, token} = await setup(t);
  assert.equal((await fetch(origin + '/api/state')).status,403);
  assert.equal((await post(origin, token, '/api/accounts', {name:'valid'}, {origin:'https://attacker.example'})).status,403);
  const status = await new Promise((resolve, reject) => { const request = http.get(origin, {headers:{host:'attacker.example'}}, response => { response.resume(); resolve(response.statusCode); }); request.on('error', reject); });
  assert.equal(status,403);
  assert.equal((await post(origin, 'a'.repeat(64), '/api/accounts', {name:'valid'})).status,403);
});

test('rejects malformed and invalid user input without creating state', async t => {
  const {origin, token} = await setup(t);
  assert.equal((await post(origin, token, '/api/accounts', {name:'../bad'})).status,400);
  const malformed = await fetch(origin + '/api/accounts', {method:'POST',headers:{'content-type':'application/json','x-session-token':token,origin},body:'{'});
  assert.equal(malformed.status,400);
  const state = await (await fetch(origin + '/api/state', {headers:{'x-session-token':token}})).json();
  assert.equal(state.accounts.length,0);
});
