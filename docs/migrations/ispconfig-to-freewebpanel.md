# ISPConfig To FreeWebPanel

> **Historical notes.** The hosted installer and preflight tools are retired. Do not run old commands. See the [retirement notice](../INSTALL.md).

FreeWebPanel takeover planning can help replace ISPConfig on single-server hosting nodes. Multi-server ISPConfig setups require extra caution because services may be split across web, DNS, mail, and database nodes.

## Preflight

*Hosted command removed; no supported installer is available.*

## Inventory Focus

- Clients and websites.
- Web roots and vhost state.
- DNS zones and whether DNS is local or remote.
- Mail domains, mailboxes, aliases, and spam settings.
- Databases and database users.
- FTP/SFTP users.
- Cron jobs.
- SSL certificates.
- Whether the installation is single-server or multi-server.

## Multi-Server Warning

If ISPConfig is managing multiple machines, do not run a single-node takeover until you know which services are local. A web-only node is different from a combined web/mail/DNS/SQL node.

## Proceed

*Hosted command removed; no supported installer is available.*