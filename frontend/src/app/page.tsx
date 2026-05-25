import { SplitHero } from "@/components/sections/split-hero";
import { MarqueeStrip } from "@/components/sections/marquee-strip";
import { FoodCategoriesStrip } from "@/components/sections/food-categories";
import { TrendingRestaurants } from "@/components/sections/trending-restaurants";
import { FashionCollections } from "@/components/sections/fashion-collections";
import { TrendingProducts } from "@/components/sections/trending-products";
import { OffersBanner } from "@/components/sections/offers-banner";
import { TrackingPreview } from "@/components/sections/tracking-preview";
import { Testimonials } from "@/components/sections/testimonials";
import { AppSection } from "@/components/sections/app-section";
import { FlashSale } from "@/components/sections/flash-sale";
import { AIRecommends } from "@/components/sections/ai-recommends";

export default function HomePage() {
  return (
    <>
      <SplitHero />
      <MarqueeStrip />
      <FoodCategoriesStrip />
      <TrendingRestaurants />
      <FashionCollections />
      <FlashSale />
      <TrendingProducts />
      <AIRecommends />
      <OffersBanner />
      <TrackingPreview />
      <Testimonials />
      <AppSection />
    </>
  );
}
