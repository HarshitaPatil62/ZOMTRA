import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { dishes, restaurants } from "@/lib/data/food";
import { RestaurantDetail } from "./_view";

type Params = { slug: string };

export async function generateMetadata(props: PageProps<"/food/restaurant/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const r = restaurants.find((x) => x.slug === slug);
  if (!r) return { title: "Restaurant" };
  return {
    title: `${r.name} · ${r.area}`,
    description: `Order from ${r.name}. ${r.cuisines.join(", ")}.`,
  };
}

export function generateStaticParams(): Params[] {
  return restaurants.map((r) => ({ slug: r.slug }));
}

export default async function RestaurantPage(
  props: PageProps<"/food/restaurant/[slug]">,
) {
  const { slug } = await props.params;
  const r = restaurants.find((x) => x.slug === slug);
  if (!r) notFound();
  const menu = dishes.filter((d) => d.restaurantId === r.id);
  return <RestaurantDetail restaurant={r} dishes={menu} />;
}
