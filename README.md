# ZOMTRA — Food + Fashion in one premium app

A production-grade dual-mode commerce platform combining a Zomato/Swiggy-style
food delivery experience with a Myntra/Nike-style fashion marketplace, in one
beautifully designed app. Built with Next.js 16, React 19, Tailwind v4, Motion
(Framer Motion), and Express + MongoDB on the backend.

```
Zomtra/
├── frontend/   # Next.js 16 App Router (TypeScript, Tailwind v4, Motion)
└── backend/    # Express 4 + Mongoose 8 + JWT (production API)
```

## Highlights

- **Split hero homepage** — Food on the left, Fashion on the right, each with
  its own gradient identity, hover physics, and stat strips.
- **Smart cross-section banner** — A floating glass pill that flips based on
  the section you're in. Browsing food? It nudges you toward fashion. Browsing
  fashion? It surfaces hot food picks.
- **Food module** — Restaurant list with quick filters, sorts, and category
  carousel; restaurant detail with veg/non-veg toggle and per-dish add-to-cart.
- **Fashion module** — Audience tabs (men/women/kids), category carousel,
  product detail with multi-image, color and size selectors, related picks,
  reviews, wishlist toggle.
- **Unified cart + checkout** — Mixes food and fashion lines, toggles between
  Razorpay / UPI / Card / COD with live conditional UI.
- **Order tracking** — SVG live map placeholder with an animated rider, an
  animated 5-stage status timeline, and a rider contact card.
- **Auth flow** — Phone or email login with a 4-digit OTP step (`1234` in
  demo), plus signup, profile, and address management.
- **Admin console** — Sidebar layout, KPI dashboard with sparkline, and
  full CRUD-shaped pages for Products, Restaurants, Orders, Users, Delivery
  riders, Analytics, and Coupons.
- **AI recommendations** — Live demo endpoint at `/api/recommend` returning
  blended food + fashion picks; rendered on the homepage.
- **Theme toggle** — Polished dark + light themes with the same gradients and
  glassmorphism in both modes.
- **SEO + performance** — Metadata, OG tags, sitemap, robots, route-level
  loading skeletons, and an error boundary.

## Tech stack

| Layer       | Choice                                                       |
| ----------- | ------------------------------------------------------------ |
| Framework   | **Next.js 16** (App Router, Turbopack)                       |
| UI          | **React 19**, **Tailwind CSS v4**, **Motion** (Framer Motion)|
| Icons       | lucide-react                                                  |
| State       | React Context + `localStorage` (cart, wishlist, theme)        |
| API         | Next.js Route Handlers for the demo, Express + MongoDB for prod |
| Lang        | TypeScript end-to-end on the frontend                         |

## Run it locally

```bash
# Frontend
cd frontend
npm install
npm run dev          # http://localhost:3000

# Backend (optional — frontend works fine without it)
cd ../backend
cp .env.example .env # set MONGODB_URI + JWT_SECRET
npm install
npm run seed         # optional sample data
npm run dev          # http://localhost:4000
```

The frontend ships with mock data so you can boot it without a database — the
backend is a fully wired Express service ready to take over once you connect
a Mongo cluster (Atlas, Compose, or self-hosted).

## File map

```
frontend/
  src/
    app/
      layout.tsx, page.tsx, sitemap.ts, robots.ts, loading.tsx,
      not-found.tsx, error.tsx
      food/             # /food + restaurant + category routes
      fashion/          # /fashion + audience + category + product routes
      cart/, checkout/, track/, wishlist/, offers/, contact/
      login/, signup/, profile/, profile/addresses/, profile/orders/
      admin/            # admin layout + 8 sub-pages
      api/              # restaurants, products, orders, recommend (mock)
    components/
      navbar, footer, theme-toggle, cross-banner,
      restaurant-card, product-card, providers, auth-shell,
      sections/         # all homepage sections + AI recommends
      ui/toast, cart-store, wishlist-store
    lib/
      types.ts, utils.ts
      data/             # mock food + fashion + reviews + offers

backend/
  src/
    config/db.js
    middleware/{auth,error}.js
    models/{user,restaurant,dish,product,order,coupon}.model.js
    controllers/{auth,restaurant,product,order}.controller.js
    routes/index.js
    seed.js, server.js
```

## Notable design decisions

- **Tailwind v4 design tokens** declared in `globals.css` via `@theme inline`
  — the dual brand identity (`food`, `fashion`, `brand`) lives there as
  CSS variables and is consumable from any utility (`bg-food`, `text-fashion`,
  `from-fashion`, etc).
- **Color-pair semantics** — Food pages adopt warm orange/amber accents,
  fashion pages adopt violet/fuchsia accents, the homepage and cart blend
  both. This visual contract makes the cross-section banner feel native.
- **Server Components first, Client Components on the leaves** — listings,
  cards, and animated bits opt into `"use client"`; everything else is
  rendered on the server. PageProps with `Promise<params>` per Next.js 16.
- **One unified cart** — `CartLine` carries a `type: "food" | "fashion"`,
  so the same cart UI handles both, preserves attributes (size, color), and
  drives the receipt counts.
- **Cross-section banner ergonomics** — Hidden after dismissal in
  `sessionStorage`, animated entrance, and respectful (no nag) — it returns
  next session.

## Roadmap

- [ ] Wire `NEXT_PUBLIC_API_URL` to point the frontend at the Express API.
- [ ] Razorpay webhook + signed redirect handler in `backend/src/payments/`.
- [ ] Real-time order tracking via Socket.IO or SSE.
- [ ] Image hosting on Cloudflare R2 / S3 for partner-uploaded assets.
- [ ] Personalised feed via vector search (Atlas Vector Search) on user
  embeddings.
- [ ] Native mobile shell (Expo) sharing the same component design tokens.

## Credits

- Photography: [Unsplash](https://unsplash.com) (mock catalogue)
- Avatars: [pravatar.cc](https://pravatar.cc)
- Built on the shoulders of the Next.js, React, and Tailwind teams.

> Crafted with obsession in Mumbai.
