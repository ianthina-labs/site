import type { AppUrlKey } from "./urls";
import { appUrls } from "./urls";

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  href: string;
  anchor: string;
  appKey: AppUrlKey;
  badge: string;
  summary: string;
  description: string;
  highlights: string[];
};

export const products: Product[] = [
  {
    slug: "core",
    name: "Ianthina Core",
    shortName: "Core",
    href: "/products/core",
    anchor: "#core",
    appKey: "app",
    badge: "Verifiers",
    summary:
      "PQ smart-account verifiers: attested ML-DSA plus an EIP-8355-style precompile path.",
    description:
      "Core is the foundation of Ianthina — post-quantum smart account verifiers for Monad. It targets ML-DSA (FIPS 204) with an attested verifier path and an EIP-8355-style precompile verifier so accounts can verify quantum-safe signatures on-chain as the chain evolves.",
    highlights: [
      "ML-DSA (FIPS 204) smart-account verification",
      "Attested ML-DSA verifier path",
      "EIP-8355-style precompile verifier",
      "Built for Monad testnet (chain 10143)",
    ],
  },
  {
    slug: "sunset",
    name: "Sunset",
    shortName: "Sunset",
    href: "/products/sunset",
    anchor: "#sunset",
    appKey: "sunset",
    badge: "Recovery",
    summary:
      "Emergency recovery and exit for wind-downs — inspired by the Perpl shutdown on Monad.",
    description:
      "Sunset is an emergency recovery and exit app for protocol wind-downs. It was shaped by the Perpl shutdown on Monad: trading halts December 17, 2026, and withdrawals end January 31, 2027. When markets freeze, users still need a clear path out.",
    highlights: [
      "Guided exit and recovery flows",
      "Wind-down checklists for users and operators",
      "Deadline-aware UX for halt and withdrawal windows",
      "Designed for chaotic shutdown moments",
    ],
  },
  {
    slug: "scan",
    name: "Scan",
    shortName: "Scan",
    href: "/products/scan",
    anchor: "#scan",
    appKey: "scan",
    badge: "Exposure",
    summary:
      "Quantum-exposure scanner, dashboard, and audit API — with x402 pay-per-audit.",
    description:
      "Scan surfaces quantum exposure across accounts and contracts. Use the dashboard for a live view, or call the audit API with x402 pay-per-audit when you only need a one-shot check.",
    highlights: [
      "Quantum-exposure scanner",
      "Operator dashboard",
      "Audit API",
      "x402 pay-per-audit",
    ],
  },
  {
    slug: "migrate",
    name: "Migrate",
    shortName: "Migrate",
    href: "/products/migrate",
    anchor: "#migrate",
    appKey: "migrate",
    badge: "Wizard",
    summary: "Wizard and CLI to move EOAs onto PQ smart accounts.",
    description:
      "Migrate helps users and teams move from classic EOAs to post-quantum smart accounts. A guided wizard covers the interactive path; a CLI covers scripting and ops.",
    highlights: [
      "Guided EOA → PQ account wizard",
      "CLI for scripted migrations",
      "Clear risk copy before you sign",
      "Testnet-first rollout",
    ],
  },
  {
    slug: "vault",
    name: "Vault",
    shortName: "Vault",
    href: "/products/vault",
    anchor: "#vault",
    appKey: "vault",
    badge: "Custody",
    summary: "PQ-secured vault with spend policies for day-to-day safety.",
    description:
      "Vault is a post-quantum secured vault with spend policies. Keep funds behind ML-DSA-backed controls while still allowing policy-bound everyday operations.",
    highlights: [
      "PQ-secured vault accounts",
      "Configurable spend policies",
      "Policy review before execution",
      "Pairs with Guard for approvals",
    ],
  },
  {
    slug: "guard",
    name: "Guard",
    shortName: "Guard",
    href: "/products/guard",
    anchor: "#guard",
    appKey: "guard",
    badge: "Policies",
    summary: "Spend-policy guard accounts that stand between keys and capital.",
    description:
      "Guard accounts enforce spend policies so a compromised session or rushed signature cannot empty the treasury. They sit with Vault and Core as the policy layer of the Ianthina stack.",
    highlights: [
      "Spend-policy guard accounts",
      "Approval queues for sensitive moves",
      "Limits, allowlists, and time bounds",
      "Built for operators and treasuries",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function productAppUrl(product: Product): string {
  return appUrls[product.appKey];
}
