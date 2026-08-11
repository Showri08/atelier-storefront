# Atelier — Multi-Page Boutique Storefront

A full e-commerce storefront with real client-side routing: a catalog,
individual product pages, a cart, a full checkout flow, an order
confirmation page, and an inventory admin panel — six distinct pages, not
one dashboard wearing different hats.

**Stack:** React 19 + Vite + React Router + Tailwind CSS v4 (client) ·
Express + better-sqlite3 (server)

## Why this exists

The first few projects in this series were all single-page dashboards —
useful for showing off data visualization and realtime sync, but they all
share one shape: one route, one screen, state flowing through one
component tree. A storefront forces a genuinely different set of problems:
navigation between pages that each need their own data fetch, cart state
that has to survive a route change and a page refresh, a checkout flow
that's a sequence rather than a single form, and a server that has to
re-price an order rather than trust whatever total the client sends.

## Pages

- **`/`** — catalog grid, filterable by category via a URL query param
  (`?category=Linens`), so filtered views are shareable links.
- **`/product/:id`** — product detail with quantity picker and add-to-cart.
- **`/cart`** — line items, quantity adjustment, free-shipping threshold.
- **`/checkout`** — shipping form + order summary side by side.
- **`/order/:id`** — confirmation page, fetched fresh from the server by
  order ID rather than passed through router state, so a refresh or a
  shared link still works.
- **`/admin`** — inventory CRUD and an order list. No authentication —
  it's a demo panel, noted as such in the UI.

## Features

- **Cart persists across routes and page refreshes** via `CartContext` +
  `localStorage` — add something to cart, close the tab, come back, it's
  still there.
- **Server-side re-pricing** — the checkout endpoint looks up each
  product's current price and stock from the database rather than trusting
  whatever the client sends, so a stale cart or a tampered request can't
  produce an incorrect order total.
- **No client-side routing 404s** — `client/vercel.json` includes the SPA
  rewrite rule that sends every path to `index.html`, so refreshing on
  `/product/abc123` or sharing that link directly both work correctly.
- **CSS-generated product imagery** — rather than sourcing stock photos
  (licensing risk for a public repo) or leaving placeholder gray boxes,
  each product renders a generated textured swatch (`ProductSwatch.jsx`)
  keyed to its category — a radial gradient for ceramics, a woven stripe
  pattern for linens, a warm glow for candles.

## Project structure

```
atelier-store/
├── server/
│   ├── db.js       schema + 10-product seed catalog across 4 categories
│   └── index.js     REST API: products CRUD, order creation + re-pricing
└── client/
    ├── vercel.json   SPA rewrite rule for client-side routing
    └── src/
        ├── pages/     Home, ProductDetail, Cart, Checkout,
        │              OrderConfirmation, Admin
        ├── components/ Nav, ProductCard, ProductSwatch
        ├── context/    CartContext (localStorage-backed)
        └── lib/api.js
```

## Getting started

Requires Node 18+.

```bash
# 1. install and start the server
cd server
npm install
npm start          # http://localhost:4003

# 2. in a second terminal, install and start the client
cd client
npm install
cp .env.example .env
npm run dev         # http://localhost:5176
```

## A note on checkout

This is a demo storefront — submitting the checkout form creates a real
order record in SQLite (with server-side re-priced totals), but no actual
payment is processed. The checkout form says as much.

## What's next

- Real payment processing (Stripe test mode)
- Search across the catalog
- Product image upload in the admin panel, replacing the generated swatches
- Auth-gated admin panel

---

Project 4 of a 20-project portfolio series.
