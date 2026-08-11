import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api, formatMoney } from "../lib/api";

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getOrder(id)
      .then((res) => setOrder(res.order))
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) {
    return (
      <div className="max-w-[600px] mx-auto px-6 py-24 text-center">
        <p className="font-mono text-[13px] text-brick mb-3">{error}</p>
        <Link to="/" className="text-[13px] text-forest underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-[600px] mx-auto px-6 py-24 text-center">
        <p className="font-mono text-[13px] text-muted">Loading…</p>
      </div>
    );
  }

  return (
    <div className="max-w-[560px] mx-auto px-6 py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-forest mb-3">
        Order confirmed
      </p>
      <h1 className="font-display text-[32px] text-ink mb-2">Thank you, {order.customerName.split(" ")[0]}.</h1>
      <p className="text-[13.5px] text-muted mb-10">
        A confirmation would normally be sent to {order.customerEmail}.
      </p>

      <div className="border border-line rounded-sm p-6 mb-8">
        <div className="flex justify-between items-baseline mb-5 pb-5 border-b border-line">
          <span className="font-mono text-[11px] uppercase text-muted">Order</span>
          <span className="font-mono text-[13px] text-ink">#{order.id}</span>
        </div>

        <div className="flex flex-col gap-3 mb-5">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between text-[13.5px]">
              <span className="text-ink/80">
                {item.name} <span className="text-muted">× {item.quantity}</span>
              </span>
              <span className="font-mono text-ink/80">
                {formatMoney(item.priceCents * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-line pt-4 flex flex-col gap-1.5">
          <div className="flex justify-between text-[13px] text-ink/70">
            <span>Subtotal</span>
            <span className="font-mono">{formatMoney(order.subtotalCents)}</span>
          </div>
          <div className="flex justify-between text-[13px] text-ink/70">
            <span>Shipping</span>
            <span className="font-mono">
              {order.shippingCents === 0 ? "Free" : formatMoney(order.shippingCents)}
            </span>
          </div>
          <div className="flex justify-between text-[16px] text-ink font-medium pt-2 border-t border-line mt-1">
            <span>Total</span>
            <span className="font-mono">{formatMoney(order.totalCents)}</span>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <p className="font-mono text-[10.5px] uppercase text-muted mb-1.5">Shipping to</p>
        <p className="text-[13.5px] text-ink/80 whitespace-pre-line">{order.shippingAddress}</p>
      </div>

      <Link to="/" className="text-[13px] text-forest underline">
        Continue browsing
      </Link>
    </div>
  );
}
