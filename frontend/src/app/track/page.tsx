import type { Metadata } from "next";
import { TrackView } from "./_view";

export const metadata: Metadata = { title: "Track your order" };

export default async function TrackPage(props: PageProps<"/track">) {
  const sp = await props.searchParams;
  const orderId =
    typeof sp.o === "string" ? sp.o : Array.isArray(sp.o) ? sp.o[0] : undefined;
  return <TrackView orderId={orderId} />;
}
