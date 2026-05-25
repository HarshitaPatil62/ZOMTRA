# ZOMTRA Backend (Express + MongoDB)

Express 4 + Mongoose 8 API powering the ZOMTRA frontend (Next.js 16).

The Next.js app ships with mock data and built-in route handlers for demo
mode. This separate Node service is the production surface — replace the
frontend's `/api` calls with `/api/v1` calls (via `NEXT_PUBLIC_API_URL`)
when you wire up a real Mongo cluster.

## Getting started

```bash
cd backend
cp .env.example .env       # set MONGODB_URI and JWT_SECRET
npm install
npm run seed               # optional: insert sample restaurants/products
npm run dev                # http://localhost:4000/api/v1/health
```

## API surface (v1)

| Method | Route                                  | Auth      | Notes                                |
| ------ | -------------------------------------- | --------- | ------------------------------------ |
| GET    | `/api/v1/health`                       | -         | Liveness                             |
| POST   | `/api/v1/auth/signup`                  | -         | `{ name, email\|phone, password }`   |
| POST   | `/api/v1/auth/login`                   | -         | `{ emailOrPhone, password }`         |
| GET    | `/api/v1/auth/me`                      | Bearer    | Returns the current user             |
| GET    | `/api/v1/restaurants?q=&city=&sort=`   | -         | List restaurants                     |
| GET    | `/api/v1/restaurants/:slug`            | -         | Restaurant + menu                    |
| GET    | `/api/v1/products?audience=&category=` | -         | List fashion products                |
| GET    | `/api/v1/products/:slug`               | -         | Product + related                    |
| GET    | `/api/v1/coupons`                      | -         | Active coupons                       |
| POST   | `/api/v1/orders`                       | Bearer    | Place an order                       |
| GET    | `/api/v1/orders`                       | Bearer    | List orders (admin → all)            |
| GET    | `/api/v1/orders/:id`                   | Bearer    | Get one order                        |
| POST   | `/api/v1/admin/restaurants`            | admin     | Create restaurant                    |
| PATCH  | `/api/v1/admin/restaurants/:id`        | admin     | Update restaurant                    |
| DELETE | `/api/v1/admin/restaurants/:id`        | admin     | Delete restaurant                    |
| POST   | `/api/v1/admin/products`               | admin     | Create product                       |
| PATCH  | `/api/v1/admin/products/:id`           | admin     | Update product                       |
| DELETE | `/api/v1/admin/products/:id`           | admin     | Delete product                       |
| PATCH  | `/api/v1/admin/orders/:id/status`      | admin     | Update order status                  |

## Layout

```
backend/
  src/
    config/db.js           # Mongoose connection
    middleware/
      auth.js              # JWT issuance + auth + RBAC
      error.js             # 404 + error handler
    models/                # Mongoose schemas
    controllers/           # Route handlers
    routes/index.js        # API surface
    seed.js                # Sample data + admin user
    server.js              # Entry point
```

## Production checklist

- [ ] Replace `JWT_SECRET` with a 32-byte random secret.
- [ ] Pin Node 20+ in your runtime.
- [ ] Run behind a reverse proxy (nginx / Cloudflare).
- [ ] Lock down `CORS_ORIGIN` to your frontend domain(s).
- [ ] Add Razorpay / Stripe webhook routes under `/payments/*`.
- [ ] Add Redis-backed rate limit for `/auth/*` (currently in-memory).
- [ ] Pipe logs to your observability stack (OpenTelemetry-ready via Express).
