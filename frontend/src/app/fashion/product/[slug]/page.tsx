import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fashionProducts } from "@/lib/data/fashion";
import { reviews } from "@/lib/data/misc";
import { ProductDetail } from "./_view";

export async function generateMetadata(
  props: PageProps<"/fashion/product/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const p = fashionProducts.find((x) => x.slug === slug);
  return p
    ? {
        title: `${p.name} · ${p.brand}`,
        description: p.description,
      }
    : { title: "Product" };
}

export function generateStaticParams() {
  return fashionProducts.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage(
  props: PageProps<"/fashion/product/[slug]">,
) {
  const { slug } = await props.params;
  const p = fashionProducts.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = fashionProducts
    .filter(
      (x) => x.id !== p.id && (x.category === p.category || x.brand === p.brand),
    )
    .slice(0, 4);
  return <ProductDetail product={p} related={related} reviews={reviews} />;
}
