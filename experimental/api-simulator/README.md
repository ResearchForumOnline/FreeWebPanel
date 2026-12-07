# Experimental FreeWebPanel API simulator

This is an **in-memory reconstruction**, not the complete FreeWebPanel or a hosting service. It combines three readable JavaScript fragments recovered from an older compiled FreeWebPanel API with new simulation and test code. The original TypeScript and complete frontend and workers have not been recovered. An optional loopback-only local server provides a demonstration interface. It has no persistence, real credentials or provisioning worker. State disappears when the process exits. Do not use it to host customers, secure accounts, or claim that a database, domain or website has been created.

It models account, site and database requests and queues synthetic jobs. A recovered database path that reported a completed job was changed to record queued/pending state; no worker completes it. The underlying service classes are for simulation only, not independently authenticated or exposed endpoints. Real hosting needs authentication, authorization, safe privileged worker design, durable state, actual service integrations, secure credential handling and isolated system tests.

## Try the local simulation

Run `npm start` and open the printed `http://127.0.0.1` address on the same machine. Stop the process with Ctrl+C; state disappears. The local server is a demonstration, not an authentication or hosting boundary.

## Run the synthetic tests

Requires Node.js 20 or later. No runtime dependencies or network services are required.

```sh
npm test
```

The tests use only synthetic input and in-memory state. Passing them does not establish security or production readiness.

## Reuse and provenance

The reconstructed author-owned code in this directory is MIT licensed; see [LICENSE](LICENSE). The simulator is derived in part from recovered, compiled FreeWebPanel JavaScript, rather than the unavailable original TypeScript. This experimental directory does not relicense separate dependencies, the rest of FreeWebPanel, or material owned by third parties. The existing Core retains its Apache-2.0 grant and the additional MIT offer described in [Core licensing](../../core/README.md).
