import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";
import db from "./db.js";

const PORT = process.env.PORT || 4003;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5176";

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// ---- Products -----------------------------------------------------------

app.get("/api/products", (_req, res) => {
  const rows = db.prepare("SELECT * FROM products ORDER BY created_at DESC").all();
  res.json({ products: rows });
});

app.get("/api/products/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Product not found" });
  res.json({ product: row });
});

app.post("/api/products", (req, res) => {
  const { name, category, price_cents, description, swatch, badge, stock } = req.body;
  if (!name || !category || !price_cents || !description) {
    return res.status(400).json({ error: "name, category, price_cents, and description are required" });
  }
  const product = {
    id: nanoid(8),
    name,
    category,
    price_cents: Math.round(price_cents),
    description,
    swatch: swatch || "#B7A48C",
    badge: badge || null,
    stock: stock ?? 10,
    created_at: Date.now(),
  };
  db.prepare(
    `INSERT INTO products (id, name, category, price_cents, description, swatch, badge, stock, created_at)
     VALUES (@id, @name, @category, @price_cents, @description, @swatch, @badge, @stock, @created_at)`
  ).run(product);
  res.status(201).json({ product });
});

app.put("/api/products/:id", (req, res) => {
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Product not found" });

  const updated = { ...existing, ...req.body, id: existing.id };
  db.prepare(
    `UPDATE products SET name=@name, category=@category, price_cents=@price_cents,
     description=@description, swatch=@swatch, badge=@badge, stock=@stock WHERE id=@id`
  ).run(updated);
  res.json({ product: updated });
});

app.delete("/api/products/:id", (req, res) => {
  db.prepare("DELETE FROM products WHERE id = ?").run(req.params.id);
  res.json({ ok: true });
});

// ---- Orders (mock checkout — no real payment processing) ------------------

app.post("/api/orders", (req, res) => {
  const { items, customerName, customerEmail, shippingAddress } = req.body;
  if (!items?.length || !customerName || !customerEmail || !shippingAddress) {
    return res.status(400).json({ error: "Missing required order fields" });
  }

  // Re-price server-side from the DB rather than trusting client totals
  const priced = items.map((item) => {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(item.productId);
    if (!product) throw new Error(`Unknown product ${item.productId}`);
    return {
      productId: product.id,
      name: product.name,
      priceCents: product.price_cents,
      quantity: item.quantity,
    };
  });

  const subtotalCents = priced.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
  const shippingCents = subtotalCents >= 10000 ? 0 : 800;
  const totalCents = subtotalCents + shippingCents;

  const order = {
    id: nanoid(10).toUpperCase(),
    items_json: JSON.stringify(priced),
    subtotal_cents: subtotalCents,
    shipping_cents: shippingCents,
    total_cents: totalCents,
    customer_name: customerName,
    customer_email: customerEmail,
    shipping_address: shippingAddress,
    status: "confirmed",
    created_at: Date.now(),
  };

  db.prepare(
    `INSERT INTO orders (id, items_json, subtotal_cents, shipping_cents, total_cents, customer_name, customer_email, shipping_address, status, created_at)
     VALUES (@id, @items_json, @subtotal_cents, @shipping_cents, @total_cents, @customer_name, @customer_email, @shipping_address, @status, @created_at)`
  ).run(order);

  res.status(201).json({
    order: {
      id: order.id,
      items: priced,
      subtotalCents,
      shippingCents,
      totalCents,
      customerName,
      customerEmail,
      shippingAddress,
      status: order.status,
      createdAt: order.created_at,
    },
  });
});

app.get("/api/orders/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Order not found" });
  res.json({
    order: {
      id: row.id,
      items: JSON.parse(row.items_json),
      subtotalCents: row.subtotal_cents,
      shippingCents: row.shipping_cents,
      totalCents: row.total_cents,
      customerName: row.customer_name,
      customerEmail: row.customer_email,
      shippingAddress: row.shipping_address,
      status: row.status,
      createdAt: row.created_at,
    },
  });
});

app.get("/api/orders", (_req, res) => {
  const rows = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
  res.json({
    orders: rows.map((row) => ({
      id: row.id,
      totalCents: row.total_cents,
      customerName: row.customer_name,
      status: row.status,
      createdAt: row.created_at,
      itemCount: JSON.parse(row.items_json).reduce((s, i) => s + i.quantity, 0),
    })),
  });
});

app.listen(PORT, () => {
  console.log(`Atelier server running on http://localhost:${PORT}`);
});
