import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPageView } from "@/components/product-page";
import { getProduct, products } from "@/lib/products";

type ProductParams = { slug: string };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ProductParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return { title: "Product" };
  }

  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: product.href },
    openGraph: {
      title: `${product.name} · Ianthina Labs`,
      description: product.summary,
      url: product.href,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<ProductParams>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }

  return <ProductPageView product={product} />;
}
