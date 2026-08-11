import { useEffect, useState } from "react";
import { api, formatMoney } from "../lib/api";
import ProductSwatch from "../components/ProductSwatch";

const EMPTY_FORM = { name: "", category: "Ceramics", price: "", description: "", swatch: "#B7A48C", badge: "", stock: 10 };
const CATEGORIES = ["Ceramics", "Linens", "Candles", "Table"];

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("products");

  function refresh() {
    api.getProducts().then((res) => setProducts(res.products));
    api.getOrders().then((res) => setOrders(res.orders));
  }

  useEffect(() => {
    refresh();
  }, []);

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: (product.price_cents / 100).toString(),
      description: product.description,
      swatch: product.swatch,
      badge: product.badge || "",
      stock: product.stock,
    });
  }

  function startNew() {
    setEditingId("new");
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: form.name,
      category: form.category,
      price_cents: Math.round(Number(form.price) * 100),
      description: form.description,
      swatch: form.swatch,
      badge: form.badge || null,
      stock: Number(form.stock),
    };
    try {
      if (editingId === "new") {
        await api.createProduct(payload);
      } else {
        await api.updateProduct(editingId, payload);
      }
      setEditingId(null);
      refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    await api.deleteProduct(id);
    refresh();
  }

  return (
    <div className="max-w-[1000px] mx-auto px-6 py-10">
      <h1 className="font-display text-[30px] text-ink mb-1">Admin</h1>
      <p className="text-[13px] text-muted mb-8">
        Manage inventory and view orders. No authentication — this is a demo panel.
      </p>

      <div className="flex gap-6 border-b border-line mb-8">
        {["products", "orders"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 text-[13px] font-mono uppercase tracking-wide border-b-2 -mb-px ${
              tab === t ? "border-ink text-ink" : "border-transparent text-muted"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "products" && (
        <>
          {editingId ? (
            <form onSubmit={handleSubmit} className="border border-line rounded-sm p-6 mb-8 max-w-[500px]">
              <p className="font-mono text-[11px] uppercase tracking-wide text-muted mb-4">
                {editingId === "new" ? "New product" : "Edit product"}
              </p>
              <div className="flex flex-col gap-3">
                <input
                  required
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="border border-line rounded-sm px-3 py-2 text-[13.5px] outline-none focus:border-ink/40"
                />
                <div className="flex gap-3">
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="flex-1 border border-line rounded-sm px-3 py-2 text-[13.5px] outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="number"
                    step="0.01"
                    placeholder="Price ($)"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-32 border border-line rounded-sm px-3 py-2 text-[13.5px] outline-none focus:border-ink/40"
                  />
                </div>
                <textarea
                  required
                  placeholder="Description"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="border border-line rounded-sm px-3 py-2 text-[13.5px] outline-none focus:border-ink/40 resize-none"
                />
                <div className="flex gap-3">
                  <input
                    type="color"
                    value={form.swatch}
                    onChange={(e) => setForm({ ...form, swatch: e.target.value })}
                    className="w-12 h-10 border border-line rounded-sm"
                  />
                  <select
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    className="flex-1 border border-line rounded-sm px-3 py-2 text-[13.5px] outline-none"
                  >
                    <option value="">No badge</option>
                    <option value="New">New</option>
                    <option value="Sale">Sale</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-24 border border-line rounded-sm px-3 py-2 text-[13.5px] outline-none focus:border-ink/40"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-forest text-paper font-mono text-[11.5px] uppercase tracking-wide px-4 py-2 rounded-sm hover:bg-forest-dark disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="font-mono text-[11.5px] uppercase tracking-wide text-muted hover:text-ink px-2"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={startNew}
              className="border border-line rounded-sm px-4 py-2.5 text-[12.5px] font-mono uppercase tracking-wide text-muted hover:text-ink hover:border-ink/30 mb-8"
            >
              + Add product
            </button>
          )}

          <div className="flex flex-col">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-4 py-3 border-b border-line">
                <ProductSwatch swatch={p.swatch} category={p.category} className="w-12 h-12 rounded-sm shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] text-ink">{p.name}</p>
                  <p className="font-mono text-[11px] text-muted">
                    {p.category} · {p.stock} in stock
                  </p>
                </div>
                <span className="font-mono text-[13px] text-ink/80 shrink-0">
                  {formatMoney(p.price_cents)}
                </span>
                <button
                  onClick={() => startEdit(p)}
                  className="font-mono text-[11px] uppercase text-muted hover:text-ink shrink-0"
                >
                  edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="font-mono text-[11px] uppercase text-muted hover:text-brick shrink-0"
                >
                  delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "orders" && (
        <div className="flex flex-col">
          {orders.length === 0 && <p className="text-[13px] text-muted">No orders yet.</p>}
          {orders.map((o) => (
            <div key={o.id} className="flex items-center gap-4 py-3 border-b border-line">
              <span className="font-mono text-[12.5px] text-ink w-24 shrink-0">#{o.id}</span>
              <span className="text-[13px] text-ink/80 flex-1">{o.customerName}</span>
              <span className="font-mono text-[11px] text-muted shrink-0">
                {o.itemCount} item{o.itemCount === 1 ? "" : "s"}
              </span>
              <span className="font-mono text-[13px] text-ink shrink-0 w-20 text-right">
                {formatMoney(o.totalCents)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
