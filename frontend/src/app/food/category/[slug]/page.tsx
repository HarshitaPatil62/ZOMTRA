import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { dishes, foodCategories, restaurants } from "@/lib/data/food";
import { CategoryView } from "./_view";

export async function generateMetadata(
  props: PageProps<"/food/category/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const cat = foodCategories.find((c) => c.slug === slug);
  return cat
    ? { title: `${cat.name} — Food`, description: `Top ${cat.name} near you.` }
    : { title: "Category" };
}

export function generateStaticParams() {
  return foodCategories.map((c) => ({ slug: c.slug }));
}

export default async function FoodCategoryPage(
  props: PageProps<"/food/category/[slug]">,
) {
  const { slug } = await props.params;
  const cat = foodCategories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const matchedDishes = dishes.filter((d) => d.category === cat.slug);
  const matchedRestaurants = restaurants.filter((r) =>
    matchedDishes.some((d) => d.restaurantId === r.id),
  );
  return (
    <CategoryView
      category={cat}
      dishes={matchedDishes}
      restaurants={matchedRestaurants}
    />
  );
}
