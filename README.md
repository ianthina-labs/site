# Ianthina Labs — site (hub)

Default application of the Ianthina **Vercel microfrontends** group. Power hub for quantum-safe account tooling on Monad.

> **Testnet only. Unaudited.** Child apps target Monad testnet (chain `10143`). Do not use with real funds.

## Stack

- Next.js App Router + TypeScript + pnpm
- [`@ianthina/ui`](https://github.com/ianthina-labs/ui) **v0.3.0** (`HubShell`, `SideNav`, `CommandPalette`, marketing primitives)
- [`@vercel/microfrontends`](https://vercel.com/docs/microfrontends) + root `microfrontends.json`

## Pages (this app)

| Path | Purpose |
| --- | --- |
| `/` | Hub landing (construction hero, readout, products directory, how-it-works) |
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
5. Deploy child app repos with matching `basePath` / path ownership when ready

## Design

Instrument hub chrome + Schematic construction graphics. Swiss editorial numerals only on the landing sample. No gradients, glows, glassmorphism, or emoji. Violet reserved for protected / primary actions.

## License

Apache-2.0
