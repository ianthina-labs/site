import { redirect, notFound } from "next/navigation";
import { PRODUCT_REDIRECTS } from "@/lib/product-redirects";

type ProductParams = { slug: string };

export function generateStaticParams() {
  return Object.keys(PRODUCT_REDIRECTS).map((slug) => ({ slug }));
}

export default async function ProductRedirectPage({
  params,
}: {
  params: Promise<ProductParams>;
}) {
  const { slug } = await params;
  const target = PRODUCT_REDIRECTS[slug];
  if (!target) {
    notFound();
  }
  redirect(target);
}
