import type { Review } from "@/lib/types";

export const reviews: Review[] = [
  {
    id: "rv1",
    user: "Aarav S.",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    date: "2 days ago",
    comment:
      "ZOMTRA replaced three apps on my phone. Ordered butter chicken AND a hoodie in the same checkout. Wild.",
  },
  {
    id: "rv2",
    user: "Meera K.",
    avatar: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    date: "1 week ago",
    comment:
      "The tracking timeline is gorgeous. I actually look forward to seeing the rider show up on the map.",
  },
  {
    id: "rv3",
    user: "Rohan D.",
    avatar: "https://i.pravatar.cc/100?img=15",
    rating: 4,
    date: "3 weeks ago",
    comment:
      "Beautiful app. The cross-section banner saved me — went for fashion, ended up ordering pizza. No regrets.",
  },
  {
    id: "rv4",
    user: "Ishita R.",
    avatar: "https://i.pravatar.cc/100?img=32",
    rating: 5,
    date: "1 month ago",
    comment:
      "Best UI I have used in any Indian commerce app. The dark mode is chef's kiss.",
  },
];

export const offers = [
  {
    id: "of1",
    title: "FLAT 50% OFF",
    sub: "On first food order",
    code: "ZOMTRA50",
    accent: "from-orange-500 to-rose-500",
    surface: "food" as const,
  },
  {
    id: "of2",
    title: "₹500 OFF",
    sub: "On fashion orders above ₹2499",
    code: "STYLE500",
    accent: "from-fuchsia-500 to-violet-600",
    surface: "fashion" as const,
  },
  {
    id: "of3",
    title: "BOGO Pizza",
    sub: "Buy 1 Get 1 — every Friday",
    code: "PIZZAFRI",
    accent: "from-amber-500 to-red-500",
    surface: "food" as const,
  },
  {
    id: "of4",
    title: "Free Shipping",
    sub: "On all sneaker orders",
    code: "FREESHIP",
    accent: "from-sky-500 to-indigo-500",
    surface: "fashion" as const,
  },
];

export const cities = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
];
