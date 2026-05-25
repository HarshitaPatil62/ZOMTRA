export type FoodCategorySlug =
  | "pizza"
  | "burger"
  | "chinese"
  | "north-indian"
  | "drinks"
  | "desserts";

export interface FoodCategory {
  slug: FoodCategorySlug;
  name: string;
  emoji: string;
  tint: string;
  image: string;
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  cuisines: string[];
  rating: number;
  ratingCount: number;
  deliveryMinutes: number;
  costForTwo: number;
  promoted?: boolean;
  offer?: string;
  image: string;
  banner?: string;
  city: string;
  area: string;
  pureVeg?: boolean;
  tags?: string[];
}

export interface Dish {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number;
  ratingCount: number;
  category: FoodCategorySlug;
  veg: boolean;
  bestseller?: boolean;
  image: string;
}

export type FashionCategorySlug =
  | "t-shirts"
  | "hoodies"
  | "shoes"
  | "jackets"
  | "watches"
  | "accessories";

export type FashionAudience = "men" | "women" | "kids";

export interface FashionCategory {
  slug: FashionCategorySlug;
  name: string;
  image: string;
  tint: string;
}

export interface FashionProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  audience: FashionAudience;
  category: FashionCategorySlug;
  price: number;
  oldPrice?: number;
  rating: number;
  ratingCount: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  trending?: boolean;
  newArrival?: boolean;
  description: string;
  tags?: string[];
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CartLine {
  id: string;
  type: "food" | "fashion";
  refId: string;
  name: string;
  image: string;
  price: number;
  qty: number;
  meta?: Record<string, string>;
}

export type OrderStatus =
  | "confirmed"
  | "preparing"
  | "picked-up"
  | "out-for-delivery"
  | "delivered";

export interface Order {
  id: string;
  type: "food" | "fashion";
  status: OrderStatus;
  placedAt: string;
  eta: string;
  total: number;
  items: CartLine[];
  rider?: {
    name: string;
    rating: number;
    phone: string;
    photo: string;
    vehicle: string;
  };
  address: string;
}
