import type { Metadata } from "next";
import { WishlistView } from "./_view";

export const metadata: Metadata = { title: "Your wishlist" };

export default function WishlistPage() {
  return <WishlistView />;
}
