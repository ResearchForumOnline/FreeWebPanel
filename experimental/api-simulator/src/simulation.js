// Experimental in-memory reconstruction. No real worker, network listener, DB or filesystem writes.
import { randomUUID } from 'node:crypto';
import { DatabaseService } from './services/database-service.js';
import { HostingService } from './services/hosting-service.js';

const identifier = /^[a-z][a-z0-9_]{0,31}$/;
const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
function requireIdentifier(value, what) {
  if (typeof value !== 'string' || !identifier.test(value)) throw new Error(`invalid_${what}`);
  return value;
}
function requireDomain(value) {
  if (typeof value !== 'string') throw new Error('invalid_domain');
  const domain = value.toLowerCase();
  if (domain.length > 253 || domain.split('.').length < 2 || !domain.split('.').every(part => label.test(part))) throw new Error('invalid_domain');
  return domain;
}
function copy(value) { return structuredClone(value); }

export function createSimulation() {
  const state = {accounts: [], sites: [], domains: [], databases: [], databaseUsers: [], jobs: []};
  const store = { getState: async () => state, update: async mutator => mutator(state) };
  const databaseService = new DatabaseService({}, store);
  const hostingService = new HostingService({}, store);
  let queue = Promise.resolve();
  const transact = fn => {
    const result = queue.then(fn);
    queue = result.then(() => undefined, () => undefined);
    return result;
  };
  const requireAccount = id => {
    if (!state.accounts.some(account => account.id === id)) throw new Error('account_not_found');
  };
  return {
    async createAccount(name) { return transact(async () => {
      requireIdentifier(name, 'account');
      if (state.accounts.some(item => item.name === name)) throw new Error('account_exists');
      const account = { id: randomUUID(), name, status: 'simulated' };
      state.accounts.push(account);
      return copy(account);
    }); },
    async createSite({accountId, name, domain}) { return transact(async () => {
      requireAccount(accountId); requireIdentifier(name, 'site');
      const normalized = requireDomain(domain);
      if (state.domains.some(item => item.fqdn === normalized)) throw new Error('domain_exists');
      const input = { accountId, name, primaryDomain: normalized, documentRoot: `/simulated/${accountId}/${name}`, phpVersion: 'not-provisioned' };
      return copy(await hostingService.createSite(input, 'simulator'));
    }); },
    async createDatabase({accountId, siteId, name, username}) { return transact(async () => {
      requireAccount(accountId); requireIdentifier(name, 'database'); requireIdentifier(username, 'username');
      if (!state.sites.some(site => site.id === siteId && site.accountId === accountId)) throw new Error('site_not_found');
      if (state.databases.some(db => db.name === name)) throw new Error('database_exists');
      return copy(await databaseService.createDatabase({accountId, siteId, name, username}, 'simulator'));
    }); },
    async snapshot() { await queue; return copy(state); }
  };
}
