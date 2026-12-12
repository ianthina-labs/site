export const siteConfig = {
  name: "Ianthina Labs",
  product: "Ianthina",
  tagline: "Post-quantum account security for Monad",
  description:
    "Ianthina Labs builds Ianthina — ML-DSA (FIPS 204) smart-account tooling for Monad. Bridge to native quantum-resistant accounts with Core, Sunset, Scan, Migrate, Vault, and Guard. Testnet-only and unaudited.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ianthina.labs",
  github: "https://github.com/ianthina-labs",
  docs: "https://github.com/ianthina-labs/docs",
  chain: {
    name: "Monad testnet",
    id: 10143,
  },
  monadNativeQr: "Q1 2027",
} as const;
