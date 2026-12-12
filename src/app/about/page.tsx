import type { Metadata } from "next";
import { Badge } from "@ianthina/ui";
import { UiLink } from "@/components/ui-link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the lab",
  description:
    "Ianthina Labs builds post-quantum account security tooling for Monad — a bridge to native quantum-resistant accounts, not a competing chain standard.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="about-page">
      <header>
        <Badge tone="accent">Ianthina Labs</Badge>
        <h1>The lab behind Ianthina</h1>
        <p>
          Ianthina Labs is the umbrella brand. Ianthina is the product:
          post-quantum (ML-DSA, FIPS 204) account security for Monad. We build
          verifiers, recovery, scanning, migration, vaults, and spend guards so
          teams can practice quantum-aware account design on testnet today.
        </p>
      </header>

      <section aria-labelledby="position-heading">
        <h2 id="position-heading">Bridge, not competitor</h2>
        <p>
          Monad plans native quantum-resistant accounts in{" "}
          {siteConfig.monadNativeQr}. Ianthina is positioned as the bridge and
          tooling layer around that transition — scanners, migration paths,
          policy controls, and recovery UX — not a rival account standard.
        </p>
      </section>

      <section aria-labelledby="focus-heading">
        <h2 id="focus-heading">What we focus on</h2>
        <div className="about-grid">
          <div className="about-card">
            <h3>Cryptography that matches the threat</h3>
            <p>
              ML-DSA (FIPS 204) smart-account verifiers, including attested and
              EIP-8355-style precompile paths as Monad evolves.
            </p>
          </div>
          <div className="about-card">
            <h3>Honest shipping posture</h3>
            <p>
              Everything is currently unaudited and Monad testnet only (chain{" "}
              {siteConfig.chain.id}). We say that up front so nobody mistakes an
              MVP for production custody.
            </p>
          </div>
          <div className="about-card">
            <h3>Shutdown-ready UX</h3>
            <p>
              Sunset exists because wind-downs are real. Perpl on Monad — trading
              halts Dec 17 2026, withdrawals end Jan 31 2027 — is the kind of
              moment recovery tooling should already be ready for.
            </p>
          </div>
          <div className="about-card">
            <h3>Shared design system</h3>
            <p>
              Product surfaces share @ianthina/ui so Core, Sunset, Scan, Migrate,
              Vault, and Guard feel like one lab.
            </p>
          </div>
        </div>
      </section>

      <section className="section cta" aria-labelledby="about-cta">
        <div className="cta-panel">
          <h2 id="about-cta">Follow the work</h2>
          <p>
            Public code and docs live under the Ianthina Labs GitHub org.
          </p>
          <div className="hero-actions">
            <UiLink href={siteConfig.github} size="lg" external>
              github.com/ianthina-labs
            </UiLink>
            <UiLink href={siteConfig.docs} variant="secondary" size="lg" external>
              Docs repo
            </UiLink>
            <UiLink href="/#products" variant="ghost" size="lg">
              See products
            </UiLink>
          </div>
        </div>
      </section>
    </article>
  );
}
