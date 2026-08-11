const TEXTURES = {
  Ceramics: (c) => `radial-gradient(circle at 35% 30%, ${c}dd, ${c} 55%, ${shade(c, -18)} 100%)`,
  Linens: (c) => `repeating-linear-gradient(115deg, ${c}, ${c} 6px, ${shade(c, -6)} 6px, ${shade(c, -6)} 12px)`,
  Candles: (c) => `radial-gradient(circle at 50% 25%, ${shade(c, 20)}, ${c} 60%, ${shade(c, -20)} 100%)`,
  Table: (c) => `repeating-linear-gradient(4deg, ${c}, ${c} 8px, ${shade(c, -10)} 8px, ${shade(c, -10)} 10px)`,
};

function shade(hex, amt) {
  const num = parseInt(hex.replace("#", ""), 16);
  let r = (num >> 16) + amt;
  let g = ((num >> 8) & 0x00ff) + amt;
  let b = (num & 0x0000ff) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export default function ProductSwatch({ swatch, category, className = "" }) {
  const texture = TEXTURES[category] || TEXTURES.Ceramics;
  return (
    <div
      className={`${className} relative overflow-hidden`}
      style={{ background: texture(swatch) }}
    >
      <div
        className="absolute inset-0"
        style={{ boxShadow: "inset 0 0 40px rgba(0,0,0,0.12)" }}
      />
    </div>
  );
}
