import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatMoney } from "../lib/api";
import ProductSwatch from "../components/ProductSwatch";

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotalCents } = useCart();
  const shippingCents = subtotalCents >= 10000 || subtotalCents === 0 ? 0 : 800;
  const totalCents = subtotalCents + shippingCents;

  if (items.length === 0) {
    return (
      <div className="max-w-[700px] mx-auto px-6 py-24 text-center">
        <p className="font-display text-[24px] text-ink mb-3">Your cart is empty</p>
        <Link to="/" className="text-[13px] text-forest underline">
          Continue browsing
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[800px] mx-auto px-6 py-12">
      <h1 className="font-display text-[32px] text-ink mb-8">Your cart</h1>

      <div className="flex flex-col mb-8">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center gap-4 py-4 border-b border-line"
          >
            <ProductSwatch
              swatch={item.swatch}
              category="Ceramics"
              className="w-16 h-16 rounded-sm shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[14px] text-ink">{item.name}</p>
              <p className="font-mono text-[12px] text-muted mt-0.5">
                {formatMoney(item.priceCents)} each
              </p>
            </div>
            <div className="flex items-center border border-line rounded-sm shrink-0">
              <button
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="w-8 h-8 text-ink/70 hover:text-ink"
              >
                −
              </button>
              <span className="w-7 text-center font-mono text-[12.5px]">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                className="w-8 h-8 text-ink/70 hover:text-ink"
              >
                +
              </button>
            </div>
            <p className="font-mono text-[13.5px] text-ink w-20 text-right shrink-0">
              {formatMoney(item.priceCents * item.quantity)}
            </p>
            <button
              onClick={() => removeItem(item.productId)}
              className="font-mono text-[10.5px] text-muted hover:text-brick shrink-0"
            >
              remove
            </button>
          </div>
        ))}
      </div>

      <div className="max-w-[300px] ml-auto">
        <div className="flex justify-between text-[13.5px] text-ink/70 mb-2">
          <span>Subtotal</span>
          <span className="font-mono">{formatMoney(subtotalCents)}</span>
        </div>
        <div className="flex justify-between text-[13.5px] text-ink/70 mb-4">
          <span>Shipping</span>
          <span className="font-mono">
            {shippingCents === 0 ? "Free" : formatMoney(shippingCents)}
          </span>
        </div>
        {shippingCents > 0 && (
          <p className="text-[11.5px] text-muted mb-4">
            Add {formatMoney(10000 - subtotalCents)} more for free shipping.
          </p>
        )}
        <div className="flex justify-between text-[16px] text-ink font-medium mb-6 pt-3 border-t border-line">
          <span>Total</span>
          <span className="font-mono">{formatMoney(totalCents)}</span>
        </div>
        <Link
          to="/checkout"
          className="block text-center bg-forest text-paper font-mono text-[12px] uppercase tracking-wide py-3 rounded-sm hover:bg-forest-dark transition-colors"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
