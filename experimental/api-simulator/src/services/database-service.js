import { createId } from '../lib/crypto.js';
export class DatabaseService {
    config;
    store;
    constructor(config, store) {
        this.config = config;
        this.store = store;
    }
    async listDatabases() {
        const state = await this.store.getState();
        return state.databases;
    }
    async createDatabase(input, actorUserId) {
        return this.store.update(async (state) => {
            const now = new Date().toISOString();
            const databaseId = createId('db');
            const userId = createId('dbu');
            const database = {
                id: databaseId,
                accountId: input.accountId,
                siteId: input.siteId,
                name: input.name,
                engine: 'mariadb',
                sizeMb: 0,
                status: 'pending',
                phpAdminPath: '/tools/phpmyadmin/',
                createdAt: now,
                updatedAt: now,
            };
            const databaseUser = {
                id: userId,
                accountId: input.accountId,
                databaseId,
                username: input.username,
                host: 'localhost',
                privileges: ['ALL PRIVILEGES'],
                status: 'pending',
                lastPasswordChangeAt: now,
                createdAt: now,
                updatedAt: now,
            };
            const job = {
                id: createId('job'),
                accountId: input.accountId,
                type: 'provision-account',
                status: 'queued',
                summary: `MariaDB provisioning requested for ${input.name}; no worker is included.`,
                createdAt: now,
                updatedAt: now,
                initiatedByUserId: actorUserId,
            };
            state.databases.push(database);
            state.databaseUsers.push(databaseUser);
            state.jobs.push(job);
            return { database, databaseUser, job };
        });
    }
}
