import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fashionProducts } from "@/lib/data/fashion";
import { ProductCard } from "@/components/product-card";

const valid = ["men", "women", "kids"] as const;
type Aud = (typeof valid)[number];

export async function generateMetadata(
  props: PageProps<"/fashion/[audience]">,
): Promise<Metadata> {
  const { audience } = await props.params;
  if (!valid.includes(audience as Aud)) return { title: "Fashion" };
  const cap = audience[0].toUpperCase() + audience.slice(1);
  return {
    title: `Fashion — ${cap}`,
    description: `Shop ${cap}'s fashion: streetwear, sneakers, watches, and more.`,
  };
}

export function generateStaticParams() {
  return valid.map((a) => ({ audience: a }));
}

export default async function AudiencePage(
  props: PageProps<"/fashion/[audience]">,
) {
  const { audience } = await props.params;
  if (!valid.includes(audience as Aud)) notFound();
  const list = fashionProducts.filter((p) => p.audience === (audience as Aud));
  const cap = audience[0].toUpperCase() + audience.slice(1);

  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-fashion/15 via-violet-500/10 to-fuchsia-500/10">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <span className="chip border-fashion/30 bg-fashion/10 text-fashion">
            👤 Fashion · {cap}
          </span>
          <h1 className="mt-3 font-display text-5xl font-black md:text-6xl">
            <span className="text-gradient-fashion">{cap}</span>
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            {list.length} curated picks across t-shirts, hoodies, shoes,
            jackets, watches and accessories.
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
