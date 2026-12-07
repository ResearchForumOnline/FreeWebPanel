import test from 'node:test';
import assert from 'node:assert/strict';
import { createSimulation } from '../src/simulation.js';
import { hashPassword, verifyPassword } from '../src/lib/crypto.js';

test('account, website and database requests remain unprovisioned in memory', async () => {
  const api = createSimulation();
  const account = await api.createAccount('example');
  const {site, job: siteJob} = await api.createSite({accountId: account.id, name: 'site', domain: 'EXAMPLE.test'});
  const result = await api.createDatabase({accountId: account.id, siteId: site.id, name: 'site_db', username: 'site_user'});
  assert.equal(site.primaryDomain, 'example.test');
  assert.equal(siteJob.status, 'queued');
  assert.equal(result.database.status, 'pending');
  assert.equal(result.databaseUser.status, 'pending');
  assert.equal(result.job.status, 'queued');
  assert.equal(result.initialPassword, undefined);
  assert.equal((await api.snapshot()).jobs.length, 2);
});

test('unknown accounts, bad identifiers and cross-account access are rejected', async () => {
  const api = createSimulation();
  await assert.rejects(() => api.createAccount('../admin'), /invalid_account/);
  const owner = await api.createAccount('owner');
  const other = await api.createAccount('other');
  await assert.rejects(() => api.createSite({accountId: 'missing', name: 'site', domain: 'example.test'}), /account_not_found/);
  await assert.rejects(() => api.createSite({accountId: owner.id, name: 'site', domain: 'bad/path'}), /invalid_domain/);
  const {site} = await api.createSite({accountId: owner.id, name: 'site', domain: 'example.test'});
  await assert.rejects(() => api.createDatabase({accountId: other.id, siteId: site.id, name: 'data', username: 'user'}), /site_not_found/);
});

test('concurrent duplicate requests are serialized and snapshots are detached', async () => {
  const api = createSimulation();
  const results = await Promise.allSettled([api.createAccount('same'), api.createAccount('same')]);
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
  const snapshot = await api.snapshot(); snapshot.accounts.length = 0;
  assert.equal((await api.snapshot()).accounts.length, 1);
});

test('recovered password hash verifies only the original password', () => {
  const encoded = hashPassword('synthetic example password');
  assert.equal(verifyPassword('synthetic example password', encoded), true);
  assert.equal(verifyPassword('different password', encoded), false);
});
