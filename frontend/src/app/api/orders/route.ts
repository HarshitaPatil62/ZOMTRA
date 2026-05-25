import { NextResponse } from "next/server";

// Mock order placement
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const id = "ZMT" + Math.floor(Math.random() * 9_000_000 + 1_000_000);
  return NextResponse.json({
    id,
    status: "confirmed",
    placedAt: new Date().toISOString(),
    eta: new Date(Date.now() + 28 * 60_000).toISOString(),
    ...body,
  });
}

// Sample fixture
export async function GET() {
  return NextResponse.json({
    data: [
      {
        id: "ZMT4823910",
        type: "food",
        status: "delivered",
        total: 1391,
      },
    ],
  });
}
