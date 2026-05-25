import { NextResponse } from "next/server";
import { fashionProducts } from "@/lib/data/fashion";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.toLowerCase();
  const audience = url.searchParams.get("audience");
  const category = url.searchParams.get("category");

  let list = fashionProducts;
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q),
    );
  }
  if (audience) list = list.filter((p) => p.audience === audience);
  if (category) list = list.filter((p) => p.category === category);
  return NextResponse.json({ data: list, total: list.length });
}
