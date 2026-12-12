# Ianthina Labs — site (hub)

Default application of the Ianthina **Vercel microfrontends** group. Power hub for quantum-safe account tooling on Monad.

> **Testnet only. Unaudited.** Child apps target Monad testnet (chain `10143`). Do not use with real funds.

## Stack

- Next.js App Router + TypeScript + pnpm
- [`@ianthina/ui`](https://github.com/ianthina-labs/ui) **v0.4.6** — Swiss Quant landing + native-mobile `HubShell` (`AppBar` / `MobileTabBar` / `BottomSheet` / `ListCard`)
- [`@vercel/microfrontends`](https://vercel.com/docs/microfrontends) + root `microfrontends.json`
- **No Next.js `basePath`.** Path ownership is via App Router nesting under `app/<name>/...` in each child repo (core = `/app`) plus microfrontends routing.

## Pages (this app)

| Path | Purpose |
| --- | --- |
| `/` | Swiss Quant marketing landing (own top nav; no HubShell) |
| `/about` | Lab positioning (HubShell) |
| `/settings` | Read-only hub prefs (HubShell) |
| `/products/*` | Redirects to child app paths |

Child apps (routed by the microfrontends group, not this package):

| Path | Vercel project | packageName |
| --- | --- | --- |
| `/app` | `ianthina-app` | `ianthina-app` |
| `/sunset` | `ianthina-sunset` | `ianthina-sunset` |
| `/scan` | `ianthina-scan` | `ianthina-scan` |
| `/migrate` | `ianthina-migrate` | `ianthina-migrate` |
| `/vault` | `ianthina-vault` | `@ianthina/vault-app` |
| `/guard` | `ianthina-guard` | `@ianthina/guard-app` |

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

`microfrontends.json` lives in this default app (`ianthina-site`). Application keys match Vercel project names; `packageName` matches each child package. Local development fallback is `ianthina-site.vercel.app`.

## Design

Landing: Swiss Quant composition from `@ianthina/ui` (`LandingNav` → `LandingHeroQuant` → `LiveRunSection` → `ProductIndex` → `LandingHowItWorks` → `Footer`). Hub chrome for other routes. Below 768px, `HubShell` switches to AppBar + MobileTabBar; approvals use `BottomSheet`, tables use `ListCard`, sticky primary actions sit above the tab bar. Desktop layout unchanged. Read-only lookups never require a wallet. No gradients, glows, glassmorphism, or emoji. Violet reserved for protected / primary actions.

Mobile screenshots (390×844): `docs/screenshots/mobile/`.

## License

Apache-2.0
