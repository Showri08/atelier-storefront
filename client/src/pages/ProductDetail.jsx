import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api, formatMoney } from "../lib/api";
import { useCart } from "../context/CartContext";
import ProductSwatch from "../components/ProductSwatch";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setAdded(false);
    api
      .getProduct(id)
      .then((res) => setProduct(res.product))
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) {
    return (
      <div className="max-w-[1100px] mx-auto px-6 py-20 text-center">
        <p className="font-mono text-[13px] text-brick mb-3">{error}</p>
        <Link to="/" className="text-[13px] text-forest underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1100px] mx-auto px-6 py-20 text-center">
        <p className="font-mono text-[13px] text-muted">Loading…</p>
      </div>
    );
  }

  function handleAdd() {
    addItem(product, quantity);
    setAdded(true);
  }

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="font-mono text-[11px] uppercase tracking-wide text-muted hover:text-ink mb-8"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <ProductSwatch
          swatch={product.swatch}
          category={product.category}
          className="aspect-[4/5] rounded-sm"
        />

        <div className="max-w-[420px]">
          <p className="font-mono text-[11px] uppercase tracking-wide text-muted mb-2">
            {product.category}
          </p>
          <h1 className="font-display text-[36px] leading-tight text-ink mb-3">
            {product.name}
          </h1>
          <p className="font-mono text-[18px] text-ink/85 mb-6">
            {formatMoney(product.price_cents)}
          </p>
          <p className="text-[14.5px] leading-relaxed text-ink/75 mb-8">
            {product.description}
          </p>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border border-line rounded-sm">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 text-ink/70 hover:text-ink"
              >
                −
              </button>
              <span className="w-8 text-center font-mono text-[13px]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="w-9 h-9 text-ink/70 hover:text-ink"
              >
                +
              </button>
            </div>
            <span className="font-mono text-[11px] text-muted">
              {product.stock} in stock
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full bg-forest text-paper font-mono text-[12px] uppercase tracking-wide py-3 rounded-sm hover:bg-forest-dark transition-colors"
          >
            {added ? "Added ✓ — add again" : "Add to cart"}
          </button>

          {added && (
            <Link
              to="/cart"
              className="block text-center text-[12.5px] text-forest underline mt-3"
            >
              View cart
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
