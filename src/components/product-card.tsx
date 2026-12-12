import { Badge } from "@ianthina/ui";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { productAppUrl } from "@/lib/products";
import { UiLink } from "./ui-link";

export function ProductCard({ product }: { product: Product }) {
  const appUrl = productAppUrl(product);

  return (
    <article id={product.slug} className="product-card">
      <div className="product-card-top">
        <Badge tone="accent">{product.badge}</Badge>
        <h3 className="product-card-title">
          <Link href={product.href}>{product.name}</Link>
        </h3>
      </div>
      <p className="product-card-summary">{product.summary}</p>
      <div className="product-card-actions">
        <UiLink href={product.href} variant="secondary" size="sm">
          Learn more
        </UiLink>
        <UiLink href={appUrl} variant="primary" size="sm" external>
          Open app
        </UiLink>
      </div>
    </article>
  );
}
