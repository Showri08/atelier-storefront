import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import { nanoid } from "nanoid";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, "atelier.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price_cents INTEGER NOT NULL,
    description TEXT NOT NULL,
    swatch TEXT NOT NULL,
    badge TEXT,
    stock INTEGER NOT NULL DEFAULT 10,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    items_json TEXT NOT NULL,
    subtotal_cents INTEGER NOT NULL,
    shipping_cents INTEGER NOT NULL,
    total_cents INTEGER NOT NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    shipping_address TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'confirmed',
    created_at INTEGER NOT NULL
  );
`);

const existing = db.prepare("SELECT id FROM products LIMIT 1").get();
if (!existing) {
  const insert = db.prepare(
    `INSERT INTO products (id, name, category, price_cents, description, swatch, badge, stock, created_at)
     VALUES (@id, @name, @category, @price_cents, @description, @swatch, @badge, @stock, @created_at)`
  );

  const seed = [
    {
      name: "Hand-Thrown Stoneware Mug",
      category: "Ceramics",
      price_cents: 3800,
      description: "Each mug is thrown on the wheel and finished with a matte tin glaze, so no two are quite the same. Holds 10oz, safe for microwave and dishwasher.",
      swatch: "#B7A48C",
      badge: "New",
      stock: 14,
    },
    {
      name: "Ribbed Ceramic Vase",
      category: "Ceramics",
      price_cents: 6400,
      description: "A tall ribbed vase in a warm speckled stoneware, glazed on the interior only to let the raw clay show through outside. Works beautifully with dried stems.",
      swatch: "#9C8E7A",
      badge: null,
      stock: 8,
    },
    {
      name: "Stacking Bowls, Set of 3",
      category: "Ceramics",
      price_cents: 8200,
      description: "Three nesting bowls in graduated sizes, each glazed in a soft oatmeal tone with a darker rim. Ideal for prep, serving, or just leaving out on the counter.",
      swatch: "#C7BBA6",
      badge: "Sale",
      stock: 6,
    },
    {
      name: "Washed Linen Duvet Cover",
      category: "Linens",
      price_cents: 14800,
      description: "Stonewashed French linen that softens with every wash. Comes with matching corner ties and two pillowcases in a dusty sage tone.",
      swatch: "#8C9683",
      badge: null,
      stock: 11,
    },
    {
      name: "Waffle-Weave Bath Towel",
      category: "Linens",
      price_cents: 3200,
      description: "A mid-weight cotton waffle towel that dries fast and takes up little drawer space. Available in a warm clay tone.",
      swatch: "#B08468",
      badge: null,
      stock: 20,
    },
    {
      name: "Linen Table Runner",
      category: "Linens",
      price_cents: 4600,
      description: "Loosely woven linen with a raw frayed edge, cut long enough for a six-seat table. Presses easily, softens further with age.",
      swatch: "#D8CFBE",
      badge: "New",
      stock: 9,
    },
    {
      name: "Beeswax Pillar Candle",
      category: "Candles",
      price_cents: 2600,
      description: "Hand-poured pure beeswax, burns clean with a natural honeyed scent and no additives. Roughly 40 hours of burn time.",
      swatch: "#D9A544",
      badge: null,
      stock: 25,
    },
    {
      name: "Fig & Cedar Soy Candle",
      category: "Candles",
      price_cents: 3400,
      description: "A warm, woody scent blended from fig leaf and cedar, poured into a reusable ceramic vessel that works as a small planter after.",
      swatch: "#6B5B4A",
      badge: "Sale",
      stock: 13,
    },
    {
      name: "Braided Jute Placemat, Set of 2",
      category: "Table",
      price_cents: 2900,
      description: "Densely braided jute in a natural finish, sturdy enough for daily use and easy to wipe down.",
      swatch: "#BFA377",
      badge: null,
      stock: 17,
    },
    {
      name: "Olive Wood Serving Board",
      category: "Table",
      price_cents: 5800,
      description: "Cut from a single piece of olive wood, each board carries its own grain pattern. Finished with food-safe mineral oil.",
      swatch: "#8A6E4E",
      badge: "New",
      stock: 7,
    },
  ];

  seed.forEach((p, i) =>
    insert.run({
      id: nanoid(8),
      ...p,
      badge: p.badge || null,
      created_at: Date.now() - i * 1000,
    })
  );
}

export default db;
