import { UiLink } from "@/components/ui-link";

export default function NotFound() {
  return (
    <div className="product-page">
      <h1>Page not found</h1>
      <p>
        That route is not part of the Ianthina Labs marketing site. Head home or
        browse the product stack.
      </p>
      <div className="hero-actions">
        <UiLink href="/" size="lg">
          Home
        </UiLink>
        <UiLink href="/#products" variant="secondary" size="lg">
          Products
        </UiLink>
      </div>
    </div>
  );
}
