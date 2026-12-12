export const siteConfig = {
  name: "Ianthina Labs",
  product: "Ianthina",
  tagline: "Quantum-safe accounts for Monad",
  description:
    "Ianthina Labs builds hybrid ECDSA + ML-DSA-44 account tooling for Monad — Scan, Migrate, Vault, Guard, and Sunset. Testnet-only and unaudited.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ianthina.xyz",
  github: "https://github.com/ianthina-labs",
  docs: "https://docs.ianthina.xyz",
  chain: {
    name: "Monad Testnet",
    id: 10143,
  },
} as const;

/** Paths owned by child microfrontends — use hard navigations. */
export const CHILD_APP_PREFIXES = [
  "/app",
  "/sunset",
  "/scan",
  "/migrate",
  "/vault",
  "/guard",
] as const;

export function isChildAppPath(href: string): boolean {
  if (/^https?:\/\//.test(href)) return false;
  return CHILD_APP_PREFIXES.some(
    (prefix) => href === prefix || href.startsWith(`${prefix}/`),
  );
}
