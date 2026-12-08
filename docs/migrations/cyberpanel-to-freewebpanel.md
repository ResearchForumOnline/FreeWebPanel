# CyberPanel To FreeWebPanel

> **Historical notes.** The hosted installer and preflight tools are retired. Do not run old commands. See the [retirement notice](../INSTALL.md).

FreeWebPanel takeover planning can help replace a CyberPanel control layer while keeping the same server and public IP where safe.

## Preflight

*Hosted command removed; no supported installer is available.*

## Inventory Focus

- Website list and document roots.
- OpenLiteSpeed vhost configuration.
- LSCache and rewrite expectations.
- DNS zones and nameserver state.
- Email accounts, forwards, and mail routing.
- Databases and users.
- SSL certificate state.
- Package limits, FTP/SFTP users, cron jobs, and backup location.

## Takeover Notes

CyberPanel servers often depend on OpenLiteSpeed-specific configuration. Preflight should identify where site behaviour depends on LiteSpeed rules, cache settings, or panel-managed vhosts before FreeWebPanel replacement.

## Proceed

*Hosted command removed; no supported installer is available.*