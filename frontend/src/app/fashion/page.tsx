import type { Metadata } from "next";
import { FashionLanding } from "./_components/fashion-landing";

export const metadata: Metadata = {
  title: "Fashion Store — premium streetwear",
  description:
    "Shop premium streetwear, sneakers, watches, and accessories from 640+ brands.",
};

export default function FashionPage() {
  return <FashionLanding />;
}
