import { NextResponse } from "next/server";
import { restaurants } from "@/lib/data/food";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.toLowerCase();
  let list = restaurants;
  if (q) {
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
        r.area.toLowerCase().includes(q),
    );
  }
  return NextResponse.json({ data: list, total: list.length });
}
