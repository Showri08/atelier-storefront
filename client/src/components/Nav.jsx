import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["Ceramics", "Linens", "Candles", "Table"];

export default function Nav() {
  const { itemCount } = useCart();

  return (
    <header className="border-b border-line bg-paper sticky top-0 z-20">
      <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-[26px] font-semibold tracking-tight text-ink">
          Atelier
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {CATEGORIES.map((cat) => (
            <NavLink
              key={cat}
              to={`/?category=${encodeURIComponent(cat)}`}
              className="text-[13px] text-ink/70 hover:text-ink relative group"
            >
              {cat}
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-ink group-hover:w-full transition-all duration-200" />
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <NavLink
            to="/admin"
            className="text-[11px] font-mono uppercase tracking-wide text-muted hover:text-ink hidden sm:inline"
          >
            Admin
          </NavLink>
          <Link to="/cart" className="flex items-center gap-1.5 text-[13px] text-ink">
            <span>Cart</span>
            <span className="font-mono text-[11px] bg-ink text-paper h-5 min-w-5 px-1 rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
