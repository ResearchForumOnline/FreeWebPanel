# HestiaCP / VestaCP To FreeWebPanel

> **Historical notes.** The hosted installer and preflight tools are retired. Do not run old commands. See the [retirement notice](../INSTALL.md).

FreeWebPanel takeover planning can replace HestiaCP or VestaCP while preserving the same server and IP where the server is healthy and backups are verified.

## Preflight

*Hosted command removed; no supported installer is available.*

Use `--replace-panel vesta` only when the installer lane supports it. Otherwise use the Hestia/Vesta inventory path and `generic` as the safe planning flag.

## Inventory Focus

- Users and domains.
- Web templates and document roots.
- DNS zones.
- Mail domains, accounts, forwarders, aliases, and spam settings.
- Databases and users.
- Cron jobs and backup archives.
- SSL certificate state.
- Firewall and fail2ban rules.

## Takeover Notes

Hestia/Vesta-style servers can be clean to inventory, but mail, DNS, and template customisation still need careful mapping. Keep old backups until customer workflows are confirmed stable.

## Proceed

*Hosted command removed; no supported installer is available.*