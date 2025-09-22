const BASE = "/api";

function normalizePrice(p) {
    if (p?.base_price_cents != null) {
        const cents= Number(p.base_price_cents);
        return Number.isFinite(cents) ? cents / 100 : 0;
    }
    const raw =
        p. base_price ??
        p.price ??      
        p.unitPrice ??
        p.unit_amount ?? 
        p.unitAmount ??
        p.amount ?? 
        p.cost ?? 
        null;


    if (raw == null) return 0;
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return n > 1000 ? n / 100 : n;      
}

async function api(path, { method = "GET", body, headers } = {}) {
    const url = `${BASE}${path.startsWith("/") ? path : "/" + path}`;
    console.log("API Request:", {method, url, body });
   
    const res = await fetch(url, {
      method,
      headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        ...(headers || {}),
        },
        body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`${res.status} ${res.statusText}${text ? " - " + text : ""}`);
    }
    return res.json();
}

export const register = (payload) =>
    api("/auth/register", { method : "POST", body: payload });

export const login = async (payload) => {
    const data = await api("/auth/login", { method: "POST", body: payload });
    if (data?.token) localStorage.setItem("token", data.token);
    return data;
};
export const getStores = () => api("/stores");
export const getCart = () => api("/cart");

export const getProducts = async () => {
    const data = await api("/products");

    console.log("Raw products from API:", data);

    const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.items)
    ? data.items
    : [];

    console.log("Normailized products list:", list);

    return list.map((p) => ({ ...p, price: normalizePrice(p) }));               
};

export const getProduct = async (id) => {
    const p = await api(`/products/${id}`);
    return {...p, price: normalizePrice(p) };
    }

