# RigSmith

**Build smarter.** A MERN stack store for a PC retailer: browse components and pre-built PCs, order them, and manage the business from an admin panel.

**Live demo:** https://rigsmith-blush.vercel.app

> This is a portfolio project. No payment is taken and nothing is shipped. The backend runs on a free plan, so the first request may take about a minute.

## Features

**Customers**
- Browse featured builds and search components by category
- Cart and wishlist saved to your account
- Checkout with delivery or free pickup, with GST and shipping calculated on the server
- Order history and order details
- Import a parts list copied from PCPartPicker and match it against inventory (experimental, no compatibility checks)

**Admins**
- Dashboard and reports
- Manage inventory, categories, suppliers, customers and orders

**Security**
- Argon2 password hashing and JWT authentication
- Role-based access control checked on the server
- Rate limiting, Helmet and a CORS allow-list

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS, Zustand |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB Atlas |
| Hosting | Vercel (client), Render (API) |

## Run locally

You need Node.js 22 and a MongoDB Atlas database (or a local replica set, because checkout uses transactions).

```bash
git clone https://github.com/KrishGuptaXO/RigSmith.git
cd RigSmith
```

**Backend:** copy `server/.env.example` to `server/.env` and fill in the values.

```bash
cd server
npm install
npm run dev
```

On an **empty database only**, run `npm run seed` and then `npm run seed:builds`. Seeding deletes existing inventory.

**Frontend:** in a second terminal:

```bash
cd client
npm install
npm run dev
```

**Tests:** run `npm test` in `server`.

## Roadmap

- Better mobile layout
- Supplier portal
- Editable profile and saved addresses
- Hardware compatibility checks

## Author

**Krish Gupta**