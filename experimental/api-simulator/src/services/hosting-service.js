import { createId } from '../lib/crypto.js';
export class HostingService {
    config;
    store;
    constructor(config, store) {
        this.config = config;
        this.store = store;
    }
    async listSites() {
        const state = await this.store.getState();
        return state.sites;
    }
    async createSite(input, actorUserId) {
        return this.store.update(async (state) => {
            const now = new Date().toISOString();
            const siteId = createId('site');
            const domainId = createId('dom');
            const site = {
                id: siteId,
                accountId: input.accountId,
                name: input.name,
                primaryDomain: input.primaryDomain,
                documentRoot: input.documentRoot,
                phpVersion: input.phpVersion,
                publishStatus: 'staging',
                sslStatus: 'pending',
                createdAt: now,
                updatedAt: now,
            };
            const domain = {
                id: domainId,
                accountId: input.accountId,
                siteId,
                fqdn: input.primaryDomain,
                kind: 'primary',
                dnsStatus: 'pending',
                sslStatus: 'pending',
                createdAt: now,
            };
            const job = {
                id: createId('job'),
                accountId: input.accountId,
                type: 'deploy-site',
                status: 'queued',
                summary: `Website deployment requested for ${input.primaryDomain}; no worker is included.`,
                createdAt: now,
                updatedAt: now,
                initiatedByUserId: actorUserId,
            };
            state.sites.push(site);
            state.domains.push(domain);
            state.jobs.push(job);
            return { site, domain, job };
        });
    }
}
