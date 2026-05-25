import type { Metadata } from "next";
import { FoodLanding } from "./_components/food-landing";

export const metadata: Metadata = {
  title: "Food Delivery — restaurants near you",
  description:
    "Browse 12,000+ restaurants, filter by cuisine, and order food delivered in 30 minutes.",
};

export default function FoodPage() {
  return <FoodLanding />;
}
