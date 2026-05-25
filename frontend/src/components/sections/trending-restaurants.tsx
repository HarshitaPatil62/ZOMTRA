import { restaurants } from "@/lib/data/food";
import { RestaurantCard } from "@/components/restaurant-card";
import { SectionHeader } from "@/components/sections/food-categories";

export function TrendingRestaurants() {
  const list = restaurants.slice(0, 6);
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <SectionHeader
        kicker="🔥 Hot in your city"
        title="Trending restaurants right now"
        subtitle="Live order velocity from the last 60 minutes."
        href="/food"
        cta="Explore all"
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r, i) => (
          <RestaurantCard key={r.id} r={r} index={i} />
        ))}
      </div>
    </section>
  );
}
