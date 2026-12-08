# Webmin / Virtualmin To FreeWebPanel

> **Historical notes.** The hosted installer and preflight tools are retired. Do not run old commands. See the [retirement notice](../INSTALL.md).

FreeWebPanel takeover planning can move a Webmin or Virtualmin server into a FreeWebPanel control layer while aiming to keep the same server/IP and hosted domains in place.

## Preflight

*Hosted command removed; no supported installer is available.*

For a Webmin-only host without Virtualmin virtual servers, use:

*Hosted command removed; no supported installer is available.*

## Inventory Focus

- Virtual servers and owners.
- Apache/Nginx configuration.
- BIND zones or external DNS usage.
- Postfix/Dovecot mail domains.
- MySQL/PostgreSQL databases.
- SSL certificate state.
- Scheduled jobs and backups.
- Any Webmin modules managing services outside normal hosting.

## Takeover Notes

Webmin is broad and can manage many system services. Preflight should identify non-hosting services so FreeWebPanel does not assume every managed service is a website/mail/SQL workload.

## Proceed

*Hosted command removed; no supported installer is available.*