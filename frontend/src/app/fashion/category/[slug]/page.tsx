import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fashionCategories, fashionProducts } from "@/lib/data/fashion";
import { ProductCard } from "@/components/product-card";

export async function generateMetadata(
  props: PageProps<"/fashion/category/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const cat = fashionCategories.find((c) => c.slug === slug);
  return cat
    ? { title: `${cat.name} — Fashion` }
    : { title: "Fashion category" };
}

export function generateStaticParams() {
  return fashionCategories.map((c) => ({ slug: c.slug }));
}

export default async function FashionCategoryPage(
  props: PageProps<"/fashion/category/[slug]">,
) {
  const { slug } = await props.params;
  const cat = fashionCategories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const list = fashionProducts.filter((p) => p.category === cat.slug);

  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-fashion/15 via-violet-500/10 to-fuchsia-500/10">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <span className="chip border-fashion/30 bg-fashion/10 text-fashion">
            👕 Fashion · {cat.name}
          </span>
          <h1 className="mt-3 font-display text-5xl font-black md:text-6xl">
            {cat.name}
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            {list.length} curated picks in {cat.name.toLowerCase()}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
