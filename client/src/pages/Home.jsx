import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../lib/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category");

  useEffect(() => {
    api
      .getProducts()
      .then((res) => setProducts(res.products))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  const visible = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  if (loading) {
    return (
      <div className="max-w-[1100px] mx-auto px-6 py-20 text-center">
        <p className="font-mono text-[13px] text-muted">Loading catalog…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[1100px] mx-auto px-6 py-20 text-center">
        <p className="font-mono text-[13px] text-brick mb-2">Couldn't reach the server</p>
        <p className="text-[12px] text-muted">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-6">
      <section className="py-16 border-b border-line mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted mb-3">
          Small-batch home goods
        </p>
        <h1 className="font-display text-[46px] leading-[1.05] text-ink max-w-[540px]">
          Objects made slowly, meant to last.
        </h1>
      </section>

      <div className="flex items-center gap-5 mb-8 flex-wrap">
        <button
          onClick={() => setSearchParams({})}
          className={`text-[13px] pb-1 border-b ${
            !activeCategory ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSearchParams({ category: cat })}
            className={`text-[13px] pb-1 border-b ${
              activeCategory === cat ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 pb-20">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
