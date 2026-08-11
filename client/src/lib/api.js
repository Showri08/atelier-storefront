const BASE = import.meta.env.VITE_SERVER_URL || "http://localhost:4003";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getProducts: () => request("/api/products"),
  getProduct: (id) => request(`/api/products/${id}`),
  createProduct: (product) =>
    request("/api/products", { method: "POST", body: JSON.stringify(product) }),
  updateProduct: (id, product) =>
    request(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(product) }),
  deleteProduct: (id) => request(`/api/products/${id}`, { method: "DELETE" }),
  createOrder: (order) =>
    request("/api/orders", { method: "POST", body: JSON.stringify(order) }),
  getOrder: (id) => request(`/api/orders/${id}`),
  getOrders: () => request("/api/orders"),
};

export function formatMoney(cents) {
  return `$${(cents / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
