import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { api, formatMoney } from "../lib/api";

export default function Checkout() {
  const { items, subtotalCents, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const shippingCents = subtotalCents >= 10000 ? 0 : 800;
  const totalCents = subtotalCents + shippingCents;

  if (items.length === 0) {
    return (
      <div className="max-w-[700px] mx-auto px-6 py-24 text-center">
        <p className="font-display text-[24px] text-ink mb-3">Nothing to check out</p>
        <Link to="/" className="text-[13px] text-forest underline">
          Continue browsing
        </Link>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.createOrder({
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        customerName: form.name,
        customerEmail: form.email,
        shippingAddress: form.address,
      });
      clearCart();
      navigate(`/order/${res.order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-[900px] mx-auto px-6 py-12">
      <h1 className="font-display text-[32px] text-ink mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-12">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-1">
            Shipping details
          </p>

          <div>
            <label className="block font-mono text-[10.5px] uppercase text-muted mb-1">
              Full name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-line rounded-sm px-3 py-2.5 text-[14px] outline-none focus:border-ink/40"
            />
          </div>

          <div>
            <label className="block font-mono text-[10.5px] uppercase text-muted mb-1">
              Email
            </label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-line rounded-sm px-3 py-2.5 text-[14px] outline-none focus:border-ink/40"
            />
          </div>

          <div>
            <label className="block font-mono text-[10.5px] uppercase text-muted mb-1">
              Shipping address
            </label>
            <textarea
              required
              rows={3}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full border border-line rounded-sm px-3 py-2.5 text-[14px] outline-none focus:border-ink/40 resize-none"
            />
          </div>

          <div className="border border-line rounded-sm px-3 py-2.5 text-[12px] text-muted mt-1">
            This is a demo storefront — no real payment is collected. Submitting
            creates a mock order record.
          </div>

          {error && <p className="text-[12.5px] text-brick">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="bg-forest text-paper font-mono text-[12px] uppercase tracking-wide py-3 rounded-sm hover:bg-forest-dark disabled:opacity-50 transition-colors mt-2"
          >
            {submitting ? "Placing order…" : `Place order — ${formatMoney(totalCents)}`}
          </button>
        </form>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-4">
            Order summary
          </p>
          <div className="flex flex-col gap-3 mb-4">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between text-[13px]">
                <span className="text-ink/80">
                  {item.name} <span className="text-muted">× {item.quantity}</span>
                </span>
                <span className="font-mono text-ink/80">
                  {formatMoney(item.priceCents * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-line pt-3 flex flex-col gap-1.5">
            <div className="flex justify-between text-[13px] text-ink/70">
              <span>Subtotal</span>
              <span className="font-mono">{formatMoney(subtotalCents)}</span>
            </div>
            <div className="flex justify-between text-[13px] text-ink/70">
              <span>Shipping</span>
              <span className="font-mono">
                {shippingCents === 0 ? "Free" : formatMoney(shippingCents)}
              </span>
            </div>
            <div className="flex justify-between text-[15px] text-ink font-medium pt-2 border-t border-line mt-1">
              <span>Total</span>
              <span className="font-mono">{formatMoney(totalCents)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
