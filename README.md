# FreeWebPanel

![FreeWebPanel GitHub hero](assets/FreeWebPanelCover.png.png)

> **Hosted installer retired.** The former domain is no longer controlled by this project. Do not use it for downloads, updates, licensing, or support. The current GitHub installer stops without downloading anything.

[![Free Core](https://img.shields.io/badge/Free%20Core-source-15c8a8?style=for-the-badge)](core/README.md)
[![Videos](https://img.shields.io/badge/videos-YouTube-red?style=for-the-badge)](docs/VIDEOS.md)

The [public Free Core](core/README.md) is a buildable control-plane foundation. This repository does not provide a production hosting installer.

The source boundary is deliberate: public Core code is testable here, while Pro automation, payment settlement, signing keys, customer data, private themes, and production inventory remain outside the repository.

## Experimental reconstruction

An [MIT-licensed in-memory API simulator](experimental/api-simulator/README.md) demonstrates reconstructed account, site and database request logic. It is incomplete and performs no real hosting or provisioning; it is separate from the public Core and installer.

## Start Here

- [Build and test Free Core locally](core/README.md)
- [Try the local API simulator](experimental/api-simulator/README.md)
- [Read the installer retirement notice](docs/INSTALL.md)
- [Read the release and update retirement notice](docs/RELEASE_CHANNEL.md)

## Public Docs

- [Buildable Free Core source](core/README.md)
- [Installer retirement notice](docs/INSTALL.md)
- [Downloads, releases, and updates](docs/DOWNLOADS_AND_RELEASES.md)
- [Feature map](docs/FEATURE_MAP.md)
- [Softaculous bridge](docs/SOFTACULOUS.md)
- [Provider operations guide](docs/PROVIDER_OPERATIONS.md)
- [Migration and panel takeover center](docs/migrations/README.md)
- [Release channel retirement notice](docs/RELEASE_CHANNEL.md)
- [Roadmap](docs/ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## Build The Public Core

```bash
cd core/api
npm install
npm test
npm run build
```

The current source slice implements the unprivileged control-plane foundation: clean owner initialization, secure sessions, customer accounts, domain validation, constrained site-root creation, and auditable state. It does not install the former production panel or provision web, mail, DNS, SQL, or certificate services.

## Featured Videos

### TalkToAI: Sovereignty Through ZeroThink and OpenZero Infrastructure

[![TalkToAI: Sovereignty Through ZeroThink and OpenZero Infrastructure](https://i.ytimg.com/vi/R52hsRdCmSM/hqdefault.jpg)](https://www.youtube.com/watch?v=R52hsRdCmSM)

This is the wider ecosystem overview for TalkToAI, ZeroThink, OpenZero, local-first infrastructure, and the connected product stack that FreeWebPanel sits beside.

### FreeWebPanel Explained Easy Hosting

[![FreeWebPanel Explained Easy Hosting](https://i.ytimg.com/vi/XmHH54gGl4Y/hqdefault.jpg)](https://www.youtube.com/watch?v=XmHH54gGl4Y)

### Breaking The License Gap by FreeWebPanel.com

[![Breaking The License Gap by FreeWebPanel.com](https://i.ytimg.com/vi/c6qEJ0vpMf4/hqdefault.jpg)](https://www.youtube.com/watch?v=c6qEJ0vpMf4)

More media and future video ideas: [docs/VIDEOS.md](docs/VIDEOS.md)

## Historical project material

The [migration planning notes](docs/migrations/README.md) and videos describe the earlier hosting panel. Do not follow legacy installer or update commands from those materials. For current source usage, start with the [Free Core README](core/README.md).

## Security

If you still run an older installation, check for any updater that uses the retired domain. The GitHub change does not disable jobs on your server. See [SECURITY.md](SECURITY.md) for reporting issues.

## Repository Boundary

This repo is intentionally public and useful, but it is not a dump of hidden production assets. It includes public docs, public diagrams, issue templates, and Free Core material. It should not include private Pro modules, private theme source, source maps, signing keys, license server internals, billing logic, customer data, server credentials, or hidden admin automation.

## License

See the [Free Core licensing notes](core/README.md) for the applicable open-source terms. FreeWebPanel names, logos, official service marks, Pro modules, paid licensing flows, update signing keys, commercial support channels, and official theme trade dress are not granted by those licenses.
