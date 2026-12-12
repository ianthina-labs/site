# Ianthina Labs — site (hub)

Default application of the Ianthina **Vercel microfrontends** group. Power hub for quantum-safe account tooling on Monad.

> **Testnet only. Unaudited.** Child apps target Monad testnet (chain `10143`). Do not use with real funds.

## Stack

- Next.js App Router + TypeScript + pnpm
- [`@ianthina/ui`](https://github.com/ianthina-labs/ui) **v0.4.1** (`HubShell`, IntentBar ⌘K, AgentDock, marketing primitives)
- [`@vercel/microfrontends`](https://vercel.com/docs/microfrontends) + root `microfrontends.json`
- **No Next.js `basePath`.** Path ownership is via App Router nesting under `app/<name>/...` in each child repo (core = `/app`) plus microfrontends routing. Assets and links resolve under `/<name>`.

## Pages (this app)

| Path | Purpose |
| --- | --- |
| `/` | Hub landing (structural — hero direction deferred to UI package) |
| `/about` | Lab positioning |
| `/settings` | Read-only hub prefs |
| `/products/*` | Redirects to child app paths |

Child apps (routed by the microfrontends group, not this package):

| Path | Vercel project |
| --- | --- |
| `/app` | `ianthina-app` |
| `/sunset` | `ianthina-sunset` |
| `/scan` | `ianthina-scan` |
| `/migrate` | `ianthina-migrate` |
| `/vault` | `ianthina-vault` |
| `/guard` | `ianthina-guard` |

## Local development

```bash
pnpm install
pnpm dev          # Next on the microfrontends-assigned port
pnpm proxy        # optional: group proxy for polyrepo local routing
```

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Microfrontends

`microfrontends.json` lives in this default app (`ianthina-site`). Application keys match Vercel project names. See [Vercel microfrontends](https://vercel.com/docs/microfrontends).

On the Vercel side you still need to:

1. Create / link projects: `ianthina-site`, `ianthina-app`, `ianthina-sunset`, `ianthina-scan`, `ianthina-migrate`, `ianthina-vault`, `ianthina-guard`
2. Enable a microfrontends group with **`ianthina-site` as the default application**
3. Deploy this repo as `ianthina-site` (root directory `.`, framework Next.js, install `pnpm install`, build `pnpm build`)
4. Point production domains at the group; set `NEXT_PUBLIC_SITE_URL`
5. Deploy child apps with App Router routes under their path prefix (no Next `basePath`); for `ianthina-vault`, Root Directory `app` is expected when the vault package lives there

## Design

Instrument hub chrome + Schematic construction graphics. Landing hero is intentionally minimal pending Brandon’s UI package direction. No gradients, glows, glassmorphism, or emoji. Violet reserved for protected / primary actions.

## License

Apache-2.0
