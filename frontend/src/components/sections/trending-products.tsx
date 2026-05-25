import { fashionProducts } from "@/lib/data/fashion";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/sections/food-categories";

export function TrendingProducts() {
  const list = fashionProducts.filter((p) => p.trending).slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <SectionHeader
        kicker="✨ Hyped this week"
        title="Trending products"
        subtitle="What everyone in the city is sliding into checkout."
        href="/fashion"
        cta="Shop trending"
      />
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.id} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
