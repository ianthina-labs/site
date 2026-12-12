import { Badge } from "@ianthina/ui";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { productAppUrl } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { UiLink } from "./ui-link";

export function ProductPageView({ product }: { product: Product }) {
  const appUrl = productAppUrl(product);

  return (
    <article className="product-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden>/</span>
        <Link href="/#products">Products</Link>
        <span aria-hidden>/</span>
        <span>{product.shortName}</span>
      </nav>

      <header className="product-hero">
        <Badge tone="accent">{product.badge}</Badge>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <div className="hero-actions">
          <UiLink href={appUrl} size="lg" external>
            Open {product.shortName}
          </UiLink>
          <UiLink href={siteConfig.docs} variant="secondary" size="lg" external>
            Docs
          </UiLink>
        </div>
        <div className="hero-meta">
          <Badge tone="info">Monad testnet · {siteConfig.chain.id}</Badge>
          <Badge tone="warning">Unaudited</Badge>
        </div>
      </header>

      <section className="section" aria-labelledby="highlights-heading">
        <h2 id="highlights-heading">What you get</h2>
        <ul className="highlight-list">
          {product.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section notice" aria-labelledby="product-notice">
        <div className="notice-panel">
          <h2 id="product-notice">Honest status</h2>
          <p>
            {product.name} is part of the Ianthina testnet MVP. It is unaudited
            and not ready for mainnet or real funds. Ianthina Labs positions
            this tooling as a bridge toward Monad&apos;s native
            quantum-resistant accounts planned for {siteConfig.monadNativeQr}.
          </p>
        </div>
      </section>
    </article>
  );
}
