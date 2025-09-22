const KEY = "cart";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function saveCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
}

export function addToCart(product, qty = 1) {
  if (!product || !product.id) return getCart();

  const addQty = Math.max(1, Number(qty || product.qty) || 1);

  const price = Number(product.price) || 0;

  const items = getCart().slice();

  const i = items.findIndex((p) => p.id === product.id);

  if (i >= 0) {
    items[i].qty = Number(items[i].qty || 0) + addQty;
    items[i].price = Number(items[i].price || 0);
  } else {
    items.push({
      id: product.id,
      name: product.name || "Unnamed",
      price,
      image_url: product.image || product.image_url || product.imageUrl || "",
      qty: addQty,
    });

    setCart(items);
    return items;
  }
}

export function updateQty(productID, qty) {
  const n = Number(qty);
  const items = getCart()
    .map((p) =>
      p.id === productID ? { ...p, qty: Number.isFinite(n) ? n : p.qty } : p
    )
    .filter((p) => (p.qty || 0) > 0);
  setCart(items);
  return items;
}

export function removeFromCart(productId) {
  const items = getCart().filter((p) => p.id !== productId);
  setCart(items);
  return items;
}

export function removeItem(id) {
  return removeFromCart(id);
}

export function clearCart() {
  setCart([]);
}

export function getSubtotal() {
  return getCart().reduce(
    (sum, p) => sum + (Number(p.price) || 0) * (Number(p.qty) || 0),
    0
  );
}

export function getItemCount() {
  return getCart().reduce((sum, p) => sum + (Number(p.qty) || 0), 0);
}
