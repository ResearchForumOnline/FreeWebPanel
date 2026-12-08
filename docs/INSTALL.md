# FreeWebPanel: hosted installer retired

The hosted production installer and preflight tools are retired. Do not run old install, update, or preflight commands pointing to the former domain, even if found in an older guide or tutorial. The current GitHub installer entry point exits before making any network request.

## What you can try locally

- [Free Core source](../core/README.md): the local control-plane foundation, not a production hosting installer.
- [Local API simulator](../experimental/api-simulator/README.md): an in-memory demonstration that does not provision services.

## Existing installations

Changing the GitHub entry point does not change installed systems or copies of older scripts. If you still operate a legacy installation, check whether it or a scheduled job uses the retired update channel. Do not run that updater; plan any maintenance or migration with verified backups. See the [release channel retirement notice](RELEASE_CHANNEL.md).
