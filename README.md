# Ianthina Labs site

Marketing site for **Ianthina Labs** — the lab behind **Ianthina**, post-quantum (ML-DSA, FIPS 204) account security for [Monad](https://www.monad.xyz/).

> **Testnet only. Unaudited.** Everything linked from this site targets Monad testnet (chain `10143`). Do not use with real funds.

## Stack

- Next.js App Router + TypeScript
- [`@ianthina/ui`](https://github.com/ianthina-labs/ui) design system (currently a **vendored v0.1.0** tarball under `vendor/` — git installs hit a broken `prepare`/DTS build; swap to published v0.2.0 when tagged)
- pnpm
- Vercel-ready from the repo root

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Hero, threat, product grid, how it works, testnet notice, CTA |
| `/products/core` | PQ smart account verifiers |
| `/products/sunset` | Emergency recovery / exit |
| `/products/scan` | Quantum-exposure scanner + x402 audit API |
| `/products/migrate` | EOA → PQ account wizard & CLI |
| `/products/vault` | PQ vault with spend policies |
| `/products/guard` | Spend-policy guard accounts |
| `/about` | Lab positioning vs Monad native QR accounts |

Also: GitHub (`https://github.com/ianthina-labs`) and docs (`https://github.com/ianthina-labs/docs`).

## Local development

```bash
pnpm install
pnpm dev
```

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Copy `.env.example` to `.env.local` when you have app URLs.

## Environment variables

| Variable | Purpose | Fallback |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL / metadata | `https://ianthina.labs` |
| `NEXT_PUBLIC_APP_URL` | Ianthina Core / main app | `#` |
| `NEXT_PUBLIC_SUNSET_URL` | Sunset app | `#` |
| `NEXT_PUBLIC_SCAN_URL` | Scan app | `#` |
| `NEXT_PUBLIC_MIGRATE_URL` | Migrate app | `#` |
| `NEXT_PUBLIC_VAULT_URL` | Vault app | `#` |
| `NEXT_PUBLIC_GUARD_URL` | Guard app | `#` |

## Vercel

- **Root directory:** `.` (repo root)
- **Framework:** Next.js (auto-detected)
- **Install:** `pnpm install`
- **Build:** `pnpm build`
- **Node:** 20+
- Set the `NEXT_PUBLIC_*` env vars above for Production / Preview as apps come online

## Brand

Palette and shell mark come from `@ianthina/ui` / [ianthina-labs/brand](https://github.com/ianthina-labs/brand): primary `#7B4EFF`, Monad `#836EF9`, Outfit for display.

## License

Apache-2.0
