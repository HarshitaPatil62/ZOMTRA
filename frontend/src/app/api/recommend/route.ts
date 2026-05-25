import { NextResponse } from "next/server";
import { dishes, restaurants } from "@/lib/data/food";
import { fashionProducts } from "@/lib/data/fashion";

// Mock AI recommendation endpoint.
// Body: { context: 'food' | 'fashion' | 'home', userId?: string }
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const ctx = body.context ?? "home";

  const pickN = <T>(arr: T[], n: number): T[] =>
    [...arr].sort(() => Math.random() - 0.5).slice(0, n);

  if (ctx === "food") {
    return NextResponse.json({
      reason: "Based on your evening biryani habit on Fridays",
      restaurants: pickN(restaurants, 3),
      dishes: pickN(dishes, 4),
    });
  }
  if (ctx === "fashion") {
    return NextResponse.json({
      reason: "You browsed sneakers and watches recently",
      products: pickN(fashionProducts, 4),
    });
  }
  return NextResponse.json({
    reason: "Mixed mood — food + fashion picks",
    dishes: pickN(dishes, 3),
    products: pickN(fashionProducts, 3),
  });
}
