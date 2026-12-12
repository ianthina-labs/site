import { Badge } from "@ianthina/ui";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { appUrls } from "@/lib/urls";
import { ProductCard } from "./product-card";
import { UiLink } from "./ui-link";

const steps = [
  {
    title: "Measure exposure",
    body: "Scan accounts and contracts for quantum-vulnerable signature schemes before you migrate.",
  },
  {
    title: "Move to PQ accounts",
    body: "Use Migrate’s wizard or CLI to take EOAs onto Ianthina smart accounts on Monad testnet.",
  },
  {
    title: "Operate with policy",
    body: "Vault and Guard keep spend policies in front of capital while Core verifies ML-DSA.",
  },
  {
    title: "Exit when you must",
    body: "Sunset is ready when a protocol winds down — recovery and exit without improvising under pressure.",
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="hero-brand">Ianthina Labs</p>
          <h1 id="hero-heading" className="hero-title">
            Post-quantum account security for Monad
          </h1>
          <p className="hero-lede">
            Ianthina is the bridge and tooling layer for ML-DSA smart accounts —
            ready now on testnet, aligned with Monad’s native quantum-resistant
            accounts planned for {siteConfig.monadNativeQr}.
          </p>
          <div className="hero-actions">
            <UiLink href={appUrls.app} size="lg">
              Open Ianthina
            </UiLink>
            <UiLink href="/#products" variant="secondary" size="lg">
              Explore products
            </UiLink>
          </div>
          <div className="hero-meta">
            <Badge tone="info">Monad testnet · {siteConfig.chain.id}</Badge>
            <Badge tone="warning">Unaudited MVP</Badge>
          </div>
        </div>
        <div className="hero-visual" aria-hidden>
          <div className="hero-orb hero-orb-a" />
          <div className="hero-orb hero-orb-b" />
          <div className="hero-shell-glow" />
          <div className="hero-mark">
            {/* Decorative mark rendered via CSS mask / gradient plane */}
          </div>
        </div>
      </section>

      <section className="section threat" aria-labelledby="threat-heading">
        <div className="section-copy">
          <p className="section-kicker">The threat</p>
          <h2 id="threat-heading">
            Today’s account keys won’t age well against quantum computers
          </h2>
          <p>
            Most crypto accounts still rely on elliptic-curve signatures. A
            cryptographically relevant quantum computer could forge those
            signatures and move funds. Post-quantum schemes like ML-DSA (FIPS
            204) are designed for that future — Ianthina brings them to Monad
            accounts before native chain support lands.
          </p>
        </div>
      </section>

      <section
        id="products"
        className="section products"
        aria-labelledby="products-heading"
      >
        <div className="section-heading">
          <p className="section-kicker">Products</p>
          <h2 id="products-heading">The Ianthina stack</h2>
          <p>
            Six tools under one lab: verifiers, recovery, scanning, migration,
            vaulting, and spend guards.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="section how"
        aria-labelledby="how-heading"
      >
        <div className="section-heading">
          <p className="section-kicker">How it works</p>
          <h2 id="how-heading">Bridge now. Meet the chain later.</h2>
          <p>
            Monad plans native quantum-resistant accounts in{" "}
            {siteConfig.monadNativeQr}. Ianthina is the tooling layer you can
            use on testnet today — not a competing account standard.
          </p>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="step">
              <span className="step-index" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="notice"
        className="section notice"
        aria-labelledby="notice-heading"
      >
        <div className="notice-panel">
          <Badge tone="danger">Read this</Badge>
          <h2 id="notice-heading">Testnet only. Unaudited.</h2>
          <p>
            Everything Ianthina ships today is experimental software on Monad
            testnet (chain {siteConfig.chain.id}). It has not been audited. Do
            not use it with real funds or on mainnet. Verifiers, apps, and APIs
            may change without notice.
          </p>
        </div>
      </section>

      <section className="section cta" aria-labelledby="cta-heading">
        <div className="cta-panel">
          <h2 id="cta-heading">Build quantum-aware accounts on Monad</h2>
          <p>
            Start on testnet, read the docs, or open the repos under Ianthina
            Labs.
          </p>
          <div className="hero-actions">
            <UiLink href={appUrls.app} size="lg">
              Launch app
            </UiLink>
            <UiLink href={siteConfig.docs} variant="secondary" size="lg" external>
              Read the docs
            </UiLink>
            <UiLink href={siteConfig.github} variant="ghost" size="lg" external>
              View GitHub
            </UiLink>
          </div>
        </div>
      </section>
    </>
  );
}
