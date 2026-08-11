import { Link } from "react-router-dom";
import ProductSwatch from "./ProductSwatch";
import { formatMoney } from "../lib/api";

const BADGE_COLOR = { New: "var(--color-forest)", Sale: "var(--color-brick)" };

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative">
        {product.badge && (
          <span
            className="hang-tag"
            style={{ backgroundColor: BADGE_COLOR[product.badge] || "var(--color-forest)" }}
          >
            {product.badge}
          </span>
        )}
        <ProductSwatch
          swatch={product.swatch}
          category={product.category}
          className="aspect-[4/5] rounded-sm mb-3 transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <p className="font-mono text-[10px] uppercase tracking-wide text-muted mb-1">
        {product.category}
      </p>
      <h3 className="font-display text-[19px] leading-snug text-ink mb-1">{product.name}</h3>
      <p className="font-mono text-[13px] text-ink/80">{formatMoney(product.price_cents)}</p>
    </Link>
  );
}
